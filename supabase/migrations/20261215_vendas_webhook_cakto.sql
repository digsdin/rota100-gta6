-- Etapa 1 das vendas: webhook da Cakto. Já aplicada no projeto mdtpkqlhkcneoojkjdac em 15/12/2026.
-- Segredos NÃO estão aqui: ficam no Vault do Supabase ('cakto_webhook_secret', 'vendas_email_pepper').
create extension if not exists pgcrypto with schema extensions;

create table public.vendas_config(chave text primary key, valor text not null);
insert into public.vendas_config values ('produto_id','73062db7-57a3-4714-b863-3378cc7be03c'),('tolerancia_s','300');

create table public.vendas_compras(
  pedido_id uuid primary key,
  ref_id text,
  email_hash text not null,          -- HMAC-SHA256 do e-mail normalizado; o e-mail em si não é guardado
  ativo boolean not null default false,
  motivo text,                       -- null | refund | chargeback | refund_requested
  liberado_em timestamptz,
  revogado_em timestamptz,
  atualizado_em timestamptz not null default now()
);
create index on public.vendas_compras(email_hash);

create table public.vendas_eventos(     -- auditoria sem dado pessoal
  id bigint generated always as identity primary key,
  recebido_em timestamptz not null default now(),
  evento text,
  pedido_id uuid,
  status_pedido text,
  resultado text not null,
  duplicado boolean not null default false
);
create index on public.vendas_eventos(evento, pedido_id);

alter table public.vendas_config enable row level security;
alter table public.vendas_compras enable row level security;
alter table public.vendas_eventos enable row level security;
revoke all on public.vendas_config, public.vendas_compras, public.vendas_eventos from anon, authenticated;

create or replace function public.vendas_segredo(p_nome text) returns text
language sql security definer set search_path = '' as $$
  select decrypted_secret from vault.decrypted_secrets where name = p_nome limit 1 $$;
revoke all on function public.vendas_segredo(text) from public, anon, authenticated;

create or replace function public.vendas_email_hash(p_email text) returns text
language sql security definer set search_path = '' as $$
  select encode(extensions.hmac(convert_to(lower(trim(p_email)),'UTF8'),
     convert_to(public.vendas_segredo('vendas_email_pepper'),'UTF8'),'sha256'),'hex') $$;
revoke all on function public.vendas_email_hash(text) from public, anon, authenticated;

/* Recebe o corpo cru e os headers da Cakto, valida a assinatura (HMAC-SHA256 de "{ts}.{corpo}"),
   a janela de tempo, e aplica o evento. Devolve 'ok:...', 'ignorado:...' ou 'rejeitado:...'.
   p_agora só existe para teste; a Edge Function nunca o envia. */
create or replace function public.vendas_processar_webhook(p_corpo text, p_ts text, p_assinatura text, p_agora bigint default null)
returns text language plpgsql security definer set search_path = '' as $$
declare
  seg text := public.vendas_segredo('cakto_webhook_secret');
  agora bigint := coalesce(p_agora, extract(epoch from now())::bigint);
  tol int := (select valor::int from public.vendas_config where chave='tolerancia_s');
  prod text := (select valor from public.vendas_config where chave='produto_id');
  esperado text; ok boolean := false; parte text; j jsonb; itens jsonb; it jsonb;
  ev text; pid uuid; st text; atual public.vendas_compras; res text; dup boolean; saida text := '';
begin
  if seg is null then return 'rejeitado:sem_segredo'; end if;
  if p_ts !~ '^[0-9]{1,12}$' then return 'rejeitado:timestamp'; end if;
  if abs(agora - p_ts::bigint) > tol then return 'rejeitado:timestamp_velho'; end if;
  esperado := 'v1=' || encode(extensions.hmac(convert_to(p_ts || '.' || p_corpo,'UTF8'), convert_to(seg,'UTF8'), 'sha256'),'hex');
  foreach parte in array string_to_array(coalesce(p_assinatura,''), ',') loop
    -- comparação de digest de tamanho fixo
    if length(trim(parte)) = length(esperado)
       and extensions.digest(trim(parte),'sha256') = extensions.digest(esperado,'sha256') then ok := true; end if;
  end loop;
  if not ok then return 'rejeitado:assinatura'; end if;

  begin j := p_corpo::jsonb; exception when others then return 'rejeitado:json'; end;
  ev := j->>'event';
  if ev is null or ev = 'checkout_abandonment' then
    insert into public.vendas_eventos(evento,resultado) values (ev,'ignorado:evento');
    return 'ignorado:evento';
  end if;
  itens := case when jsonb_typeof(j->'data')='array' then j->'data' else jsonb_build_array(j->'data') end;

  for it in select * from jsonb_array_elements(itens) loop
    begin pid := (it->>'id')::uuid; exception when others then pid := null; end;
    st := it->>'status';
    if pid is null then res := 'ignorado:sem_id';
    elsif coalesce(it->'product'->>'id','') <> prod then res := 'ignorado:outro_produto';
    else
      select * into atual from public.vendas_compras where pedido_id = pid for update;
      if ev = 'purchase_approved' and st = 'paid' then
        if atual.motivo in ('refund','chargeback') then res := 'ignorado:ja_revogado_definitivo';
        elsif atual.ativo then res := 'ok:ja_ativo';
        else
          insert into public.vendas_compras(pedido_id,ref_id,email_hash,ativo,motivo,liberado_em,revogado_em,atualizado_em)
          values (pid, it->>'refId', public.vendas_email_hash(it->'customer'->>'email'), true, null, now(), null, now())
          on conflict (pedido_id) do update set ativo=true, motivo=null, liberado_em=coalesce(public.vendas_compras.liberado_em, now()), revogado_em=null, atualizado_em=now();
          res := 'ok:liberado';
        end if;
      elsif ev in ('refund','chargeback','refund_requested') then
        if atual.pedido_id is null then
          insert into public.vendas_compras(pedido_id,ref_id,email_hash,ativo,motivo,revogado_em)
          values (pid, it->>'refId', public.vendas_email_hash(it->'customer'->>'email'), false, ev, now());
          res := 'ok:revogado';
        elsif not atual.ativo and atual.motivo = ev then res := 'ok:ja_revogado';
        elsif atual.motivo in ('refund','chargeback') then res := 'ok:ja_revogado';
        else
          update public.vendas_compras set ativo=false, motivo=ev, revogado_em=now(), atualizado_em=now() where pedido_id = pid;
          res := 'ok:revogado';
        end if;
      else res := 'ignorado:evento';
      end if;
    end if;
    dup := exists(select 1 from public.vendas_eventos where evento=ev and pedido_id=pid and status_pedido is not distinct from st);
    insert into public.vendas_eventos(evento,pedido_id,status_pedido,resultado,duplicado) values (ev,pid,st,res,dup);
    saida := saida || case when saida='' then '' else ',' end || res;
  end loop;
  return coalesce(nullif(saida,''),'ignorado:vazio');
end $$;
revoke all on function public.vendas_processar_webhook(text,text,text,bigint) from public, anon, authenticated;
grant execute on function public.vendas_processar_webhook(text,text,text,bigint) to service_role;

-- Etapa 2 das vendas: status do comprador e limite de aparelhos. Já aplicada no projeto em 15/12/2026.
insert into public.vendas_config values ('limite_aparelhos','3'),('janela_aparelho_dias','30') on conflict do nothing;

create table public.vendas_aparelhos(
  user_id uuid not null references auth.users(id) on delete cascade,
  aparelho text not null,            -- hash de um id aleatório do aparelho; não identifica a pessoa
  criado_em timestamptz not null default now(),
  ultimo_uso timestamptz not null default now(),
  primary key (user_id, aparelho)
);
alter table public.vendas_aparelhos enable row level security;
revoke all on public.vendas_aparelhos from anon, authenticated;

/* A compra é achada pelo e-mail verificado do login, nunca por algo que o navegador mande.
   Retorna: ok | sem_compra | limite | sem_login | aparelho_invalido */
create or replace function public.comprador_status(p_aparelho text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  em text := auth.jwt()->>'email';
  lim int := (select valor::int from public.vendas_config where chave='limite_aparelhos');
  jan int := (select valor::int from public.vendas_config where chave='janela_aparelho_dias');
  n int;
begin
  if uid is null or em is null then return 'sem_login'; end if;
  if p_aparelho !~ '^[0-9a-f]{64}$' then return 'aparelho_invalido'; end if;
  if not exists(select 1 from public.vendas_compras where email_hash = public.vendas_email_hash(em) and ativo) then
    return 'sem_compra';
  end if;
  update public.vendas_aparelhos set ultimo_uso = now() where user_id = uid and aparelho = p_aparelho;
  if found then return 'ok'; end if;
  select count(*) into n from public.vendas_aparelhos where user_id = uid and ultimo_uso > now() - make_interval(days => jan);
  if n >= lim then return 'limite'; end if;
  insert into public.vendas_aparelhos(user_id, aparelho) values (uid, p_aparelho) on conflict do nothing;
  return 'ok';
end $$;
revoke all on function public.comprador_status(text) from public, anon;
grant execute on function public.comprador_status(text) to authenticated;

create or replace function public.comprador_liberar_aparelhos(p_aparelho text) returns text
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then return 'sem_login'; end if;
  delete from public.vendas_aparelhos where user_id = auth.uid() and aparelho <> coalesce(p_aparelho,'');
  return 'ok';
end $$;
revoke all on function public.comprador_liberar_aparelhos(text) from public, anon;
grant execute on function public.comprador_liberar_aparelhos(text) to authenticated;

-- Cortesia para quem já usava o app antes de fechar (decisão do Diego, 15/12/2026). Já aplicada no projeto.
-- Cada aparelho com progresso registra o hash do seu id aleatório enquanto o registro está aberto.
-- Ao fechar o app, gravar vendas_config.cortesia_ate = data/hora da virada: nenhum aparelho novo entra depois.
insert into public.vendas_config values ('cortesia_ate','') on conflict do nothing;
create table public.vendas_cortesia(aparelho text primary key, criado_em timestamptz not null default now());
alter table public.vendas_cortesia enable row level security;
revoke all on public.vendas_cortesia from anon, authenticated;
create or replace function public.cortesia_registrar(p_aparelho text) returns text
language plpgsql security definer set search_path = '' as $$
declare ate text := (select valor from public.vendas_config where chave='cortesia_ate');
begin
  if p_aparelho !~ '^[0-9a-f]{64}$' then return 'aparelho_invalido'; end if;
  if exists(select 1 from public.vendas_cortesia where aparelho = p_aparelho) then return 'ok'; end if;
  if coalesce(ate,'') <> '' and now() > ate::timestamptz then return 'encerrado'; end if;
  insert into public.vendas_cortesia(aparelho) values (p_aparelho) on conflict do nothing;
  return 'ok';
end $$;
create or replace function public.cortesia_status(p_aparelho text) returns text
language sql security definer set search_path = '' as $$
  select case when exists(select 1 from public.vendas_cortesia where aparelho = p_aparelho) then 'ok' else 'nao' end $$;
revoke all on function public.cortesia_registrar(text), public.cortesia_status(text) from public;
grant execute on function public.cortesia_registrar(text), public.cortesia_status(text) to anon, authenticated;

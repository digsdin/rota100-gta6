-- Dono/admin (Diego): acesso permanente sem compra e sem contar no limite de aparelhos. Já aplicada.
-- O e-mail do dono entra SÓ como HMAC, direto no banco: insert into public.vendas_donos values (public.vendas_email_hash('<email>'));
create table public.vendas_donos(email_hash text primary key, criado_em timestamptz not null default now());
alter table public.vendas_donos enable row level security;
revoke all on public.vendas_donos from anon, authenticated;
-- comprador_status passou a checar vendas_donos antes da compra (ver definição atual no banco):
--   if exists(select 1 from public.vendas_donos where email_hash = public.vendas_email_hash(em)) then return 'ok'; end if;

-- Dono entra em 6 aparelhos sem compra e sem ocupar vaga; navegador não lê a tabela. Esperado: TESTES_OK 8.
do $$
declare uid uuid := gen_random_uuid(); n int := 0; r text; i int;
begin
  insert into auth.users(id, email, aud, role) values (uid, 'dono@exemplo.com', 'authenticated', 'authenticated');
  insert into public.vendas_donos values (public.vendas_email_hash('dono@exemplo.com'));
  perform set_config('request.jwt.claims', json_build_object('sub', uid, 'email', 'dono@exemplo.com', 'role','authenticated')::text, true);
  set local role authenticated;
  for i in 1..6 loop
    r := public.comprador_status(repeat(chr(96+i),64)); if r <> 'ok' then raise exception 'D% %', i, r; end if; n:=n+1;
  end loop;
  begin perform 1 from public.vendas_donos; raise exception 'D7 leu'; exception when insufficient_privilege then n:=n+1; end;
  reset role;
  if exists(select 1 from public.vendas_aparelhos where user_id=uid) then raise exception 'D8 contou aparelho'; end if; n:=n+1;
  raise exception 'TESTES_OK %', n;
end $$;

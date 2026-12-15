-- Testes do status do comprador e do limite de aparelhos (rodar no SQL do Supabase).
-- Termina com erro de propósito para desfazer tudo. Esperado: ERROR "TESTES_OK n".
do $$
declare
  uid uuid := gen_random_uuid();
  uid2 uuid := gen_random_uuid();
  a1 text := repeat('a',64); a2 text := repeat('b',64); a3 text := repeat('c',64); a4 text := repeat('d',64);
  n int := 0; r text;
begin
  insert into auth.users(id, email, aud, role) values (uid, 'comprador@exemplo.com', 'authenticated', 'authenticated'),
                                                      (uid2, 'curioso@exemplo.com', 'authenticated', 'authenticated');
  insert into public.vendas_compras(pedido_id, email_hash, ativo, liberado_em)
    values (gen_random_uuid(), public.vendas_email_hash('comprador@exemplo.com'), true, now());

  -- 1. sem login
  perform set_config('request.jwt.claims', '{}', true);
  set local role authenticated;
  r := public.comprador_status(a1); if r <> 'sem_login' then raise exception 'C1 %', r; end if; n := n+1;

  -- 2. logado sem compra: não libera
  perform set_config('request.jwt.claims', json_build_object('sub', uid2, 'email', 'curioso@exemplo.com', 'role','authenticated')::text, true);
  r := public.comprador_status(a1); if r <> 'sem_compra' then raise exception 'C2 %', r; end if; n := n+1;

  -- 3. comprador: aparelhos 1, 2 e 3 entram; o 4º bate no limite
  perform set_config('request.jwt.claims', json_build_object('sub', uid, 'email', 'comprador@exemplo.com', 'role','authenticated')::text, true);
  r := public.comprador_status('nao-e-hash'); if r <> 'aparelho_invalido' then raise exception 'C3a %', r; end if; n := n+1;
  r := public.comprador_status(a1); if r <> 'ok' then raise exception 'C3 %', r; end if; n := n+1;
  r := public.comprador_status(a2); if r <> 'ok' then raise exception 'C3b %', r; end if; n := n+1;
  r := public.comprador_status(a3); if r <> 'ok' then raise exception 'C3c %', r; end if; n := n+1;
  r := public.comprador_status(a4); if r <> 'limite' then raise exception 'C3d %', r; end if; n := n+1;
  -- aparelho já conhecido continua funcionando (celular + PC não são punidos)
  r := public.comprador_status(a1); if r <> 'ok' then raise exception 'C3e %', r; end if; n := n+1;

  -- 4. "usar só neste aparelho" libera vaga
  r := public.comprador_liberar_aparelhos(a4); if r <> 'ok' then raise exception 'C4 %', r; end if; n := n+1;
  r := public.comprador_status(a4); if r <> 'ok' then raise exception 'C4b %', r; end if; n := n+1;

  -- 5. o navegador não lê a tabela de compras nem a de aparelhos
  begin perform 1 from public.vendas_compras; raise exception 'C5 leu compras'; exception when insufficient_privilege then n := n+1; end;
  begin perform 1 from public.vendas_aparelhos; raise exception 'C5b leu aparelhos'; exception when insufficient_privilege then n := n+1; end;
  begin perform public.vendas_email_hash('x'); raise exception 'C5c hash exposto'; exception when insufficient_privilege then n := n+1; end;

  -- 6. reembolso revoga: o mesmo comprador, no mesmo aparelho, perde o acesso
  reset role;
  update public.vendas_compras set ativo = false, motivo = 'refund' where email_hash = public.vendas_email_hash('comprador@exemplo.com');
  set local role authenticated;
  r := public.comprador_status(a1); if r <> 'sem_compra' then raise exception 'C6 %', r; end if; n := n+1;

  -- 7. anônimo (sem login) não chama a função
  reset role; set local role anon;
  begin perform public.comprador_status(a1); raise exception 'C7 anon chamou'; exception when insufficient_privilege then n := n+1; end;
  reset role;

  raise exception 'TESTES_OK %', n;
end $$;

-- Testes do processamento do webhook da Cakto (rodar no SQL do Supabase).
-- Tudo roda dentro de um bloco que termina com erro de propósito: nada fica gravado
-- (nem o segredo de teste, nem as compras falsas). Resultado esperado: ERROR "TESTES_OK n".
do $$
declare
  seg text := 'segredo-de-teste-r100';
  prod text := (select valor from public.vendas_config where chave='produto_id');
  ped text := '11111111-2222-4333-8444-555555555555';
  ts text := extract(epoch from now())::bigint::text;
  n int := 0;
  corpo text; r text;
  ass text;
  function_sig text;
begin
  -- o teste usa um segredo próprio; se já houver um real, troca só dentro do bloco
  delete from vault.secrets where name = 'cakto_webhook_secret';
  perform vault.create_secret(seg, 'cakto_webhook_secret');

  corpo := format('{"secret":"x","event":"purchase_approved","data":{"id":"%s","refId":"TESTE1","status":"paid","product":{"id":"%s"},"customer":{"email":"Teste@Exemplo.com "}}}', ped, prod);
  ass := 'v1=' || encode(extensions.hmac(convert_to(ts||'.'||corpo,'UTF8'), convert_to(seg,'UTF8'),'sha256'),'hex');

  -- 1. assinatura forjada (segredo errado) é rejeitada e não libera
  r := public.vendas_processar_webhook(corpo, ts, 'v1=' || encode(extensions.hmac(convert_to(ts||'.'||corpo,'UTF8'), convert_to('chute','UTF8'),'sha256'),'hex'));
  if r <> 'rejeitado:assinatura' then raise exception 'F1 %', r; end if; n := n+1;
  if exists(select 1 from public.vendas_compras where pedido_id=ped::uuid) then raise exception 'F1b liberou'; end if; n := n+1;

  -- 2. corpo adulterado com assinatura válida do corpo original é rejeitado
  r := public.vendas_processar_webhook(replace(corpo,'TESTE1','TESTE9'), ts, ass);
  if r <> 'rejeitado:assinatura' then raise exception 'F2 %', r; end if; n := n+1;

  -- 3. timestamp velho (replay) é rejeitado mesmo com assinatura certa
  r := public.vendas_processar_webhook(corpo, ts, ass, ts::bigint + 301);
  if r <> 'rejeitado:timestamp_velho' then raise exception 'F3 %', r; end if; n := n+1;

  -- 4. sem assinatura / lixo
  r := public.vendas_processar_webhook(corpo, ts, '');
  if r <> 'rejeitado:assinatura' then raise exception 'F4 %', r; end if; n := n+1;
  r := public.vendas_processar_webhook(corpo, 'abc', ass);
  if r <> 'rejeitado:timestamp' then raise exception 'F4b %', r; end if; n := n+1;

  -- 5. evento legítimo libera
  r := public.vendas_processar_webhook(corpo, ts, ass);
  if r <> 'ok:liberado' then raise exception 'F5 %', r; end if; n := n+1;
  if not (select ativo from public.vendas_compras where pedido_id=ped::uuid) then raise exception 'F5b'; end if; n := n+1;
  -- e-mail guardado só como hash, normalizado (maiúsculas/espaços)
  if (select email_hash from public.vendas_compras where pedido_id=ped::uuid) <> public.vendas_email_hash('teste@exemplo.com') then raise exception 'F5c'; end if; n := n+1;
  if (select email_hash from public.vendas_compras where pedido_id=ped::uuid) like '%@%' then raise exception 'F5d'; end if; n := n+1;

  -- 6. mesmo evento duas vezes: não cria segunda liberação, fica marcado como duplicado
  r := public.vendas_processar_webhook(corpo, ts, ass);
  if r <> 'ok:ja_ativo' then raise exception 'F6 %', r; end if; n := n+1;
  if (select count(*) from public.vendas_compras where pedido_id=ped::uuid) <> 1 then raise exception 'F6b'; end if; n := n+1;
  if not exists(select 1 from public.vendas_eventos where pedido_id=ped::uuid and duplicado) then raise exception 'F6c'; end if; n := n+1;

  -- 7. outro produto é ignorado
  r := public.vendas_processar_webhook(replace(corpo, prod, '00000000-0000-4000-8000-000000000000'), ts,
       'v1=' || encode(extensions.hmac(convert_to(ts||'.'||replace(corpo, prod, '00000000-0000-4000-8000-000000000000'),'UTF8'), convert_to(seg,'UTF8'),'sha256'),'hex'));
  if r <> 'ignorado:outro_produto' then raise exception 'F7 %', r; end if; n := n+1;

  -- 8. reembolso revoga
  corpo := format('{"event":"refund","data":{"id":"%s","status":"refunded","product":{"id":"%s"},"customer":{"email":"teste@exemplo.com"}}}', ped, prod);
  r := public.vendas_processar_webhook(corpo, ts, 'v1=' || encode(extensions.hmac(convert_to(ts||'.'||corpo,'UTF8'), convert_to(seg,'UTF8'),'sha256'),'hex'));
  if r <> 'ok:revogado' then raise exception 'F8 %', r; end if; n := n+1;
  if (select ativo from public.vendas_compras where pedido_id=ped::uuid) then raise exception 'F8b'; end if; n := n+1;

  -- 9. aprovação chegando atrasada depois do reembolso NÃO reativa
  corpo := format('{"secret":"x","event":"purchase_approved","data":{"id":"%s","refId":"TESTE1","status":"paid","product":{"id":"%s"},"customer":{"email":"teste@exemplo.com"}}}', ped, prod);
  r := public.vendas_processar_webhook(corpo, ts, 'v1=' || encode(extensions.hmac(convert_to(ts||'.'||corpo,'UTF8'), convert_to(seg,'UTF8'),'sha256'),'hex'));
  if r <> 'ignorado:ja_revogado_definitivo' then raise exception 'F9 %', r; end if; n := n+1;

  -- 10. chargeback (inclusive MED) revoga; refund_requested revoga e é reversível
  ped := '22222222-2222-4333-8444-555555555555';
  corpo := format('{"event":"purchase_approved","data":[{"id":"%s","status":"paid","product":{"id":"%s"},"customer":{"email":"b@exemplo.com"}}]}', ped, prod);
  r := public.vendas_processar_webhook(corpo, ts, 'v1=' || encode(extensions.hmac(convert_to(ts||'.'||corpo,'UTF8'), convert_to(seg,'UTF8'),'sha256'),'hex'));
  if r <> 'ok:liberado' then raise exception 'F10 data em lista (V2) %', r; end if; n := n+1;
  corpo := format('{"event":"chargeback","data":{"id":"%s","status":"MED","product":{"id":"%s"},"customer":{"email":"b@exemplo.com"}}}', ped, prod);
  r := public.vendas_processar_webhook(corpo, ts, 'v1=' || encode(extensions.hmac(convert_to(ts||'.'||corpo,'UTF8'), convert_to(seg,'UTF8'),'sha256'),'hex'));
  if r <> 'ok:revogado' then raise exception 'F10b %', r; end if; n := n+1;

  ped := '33333333-2222-4333-8444-555555555555';
  corpo := format('{"event":"purchase_approved","data":{"id":"%s","status":"paid","product":{"id":"%s"},"customer":{"email":"c@exemplo.com"}}}', ped, prod);
  perform public.vendas_processar_webhook(corpo, ts, 'v1=' || encode(extensions.hmac(convert_to(ts||'.'||corpo,'UTF8'), convert_to(seg,'UTF8'),'sha256'),'hex'));
  corpo := format('{"event":"refund_requested","data":{"id":"%s","status":"refund_requested","product":{"id":"%s"},"customer":{"email":"c@exemplo.com"}}}', ped, prod);
  r := public.vendas_processar_webhook(corpo, ts, 'v1=' || encode(extensions.hmac(convert_to(ts||'.'||corpo,'UTF8'), convert_to(seg,'UTF8'),'sha256'),'hex'));
  if r <> 'ok:revogado' then raise exception 'F11 %', r; end if; n := n+1;
  corpo := format('{"event":"purchase_approved","data":{"id":"%s","status":"paid","product":{"id":"%s"},"customer":{"email":"c@exemplo.com"},"x":1}}', ped, prod);
  r := public.vendas_processar_webhook(corpo, ts, 'v1=' || encode(extensions.hmac(convert_to(ts||'.'||corpo,'UTF8'), convert_to(seg,'UTF8'),'sha256'),'hex'));
  if r <> 'ok:liberado' then raise exception 'F11b desistência do reembolso %', r; end if; n := n+1;

  -- 12. auditoria não guarda e-mail nem corpo
  if exists(select 1 from public.vendas_eventos e where e.resultado like '%@%' or e.evento like '%@%') then raise exception 'F12'; end if; n := n+1;

  -- 13. anon e authenticated não leem as tabelas nem chamam as funções
  if has_table_privilege('anon','public.vendas_compras','select') or has_table_privilege('authenticated','public.vendas_compras','select')
     or has_table_privilege('anon','public.vendas_eventos','select') then raise exception 'F13 tabela exposta'; end if; n := n+1;
  if has_function_privilege('anon','public.vendas_processar_webhook(text,text,text,bigint)','execute')
     or has_function_privilege('anon','public.vendas_segredo(text)','execute')
     or has_function_privilege('authenticated','public.vendas_segredo(text)','execute')
     or has_function_privilege('anon','public.vendas_email_hash(text)','execute') then raise exception 'F13b função exposta'; end if; n := n+1;

  raise exception 'TESTES_OK %', n;
end $$;

-- Testes da cortesia. Termina com erro de propósito (desfaz tudo). Esperado: ERROR "TESTES_OK 9".
do $$
declare n int := 0; r text; a text := repeat('e',64); b text := repeat('f',64);
begin
  set local role anon;
  r := public.cortesia_registrar('xx'); if r <> 'aparelho_invalido' then raise exception 'K1 %', r; end if; n:=n+1;
  r := public.cortesia_status(a); if r <> 'nao' then raise exception 'K2 %', r; end if; n:=n+1;
  r := public.cortesia_registrar(a); if r <> 'ok' then raise exception 'K3 %', r; end if; n:=n+1;
  r := public.cortesia_status(a); if r <> 'ok' then raise exception 'K4 %', r; end if; n:=n+1;
  begin perform 1 from public.vendas_cortesia; raise exception 'K5 leu tabela'; exception when insufficient_privilege then n:=n+1; end;
  reset role;
  update public.vendas_config set valor = (now() - interval '1 minute')::text where chave='cortesia_ate';
  set local role anon;
  r := public.cortesia_registrar(b); if r <> 'encerrado' then raise exception 'K6 aparelho novo depois do fim %', r; end if; n:=n+1;
  r := public.cortesia_status(b); if r <> 'nao' then raise exception 'K7 %', r; end if; n:=n+1;
  r := public.cortesia_registrar(a); if r <> 'ok' then raise exception 'K8 aparelho antigo perdeu %', r; end if; n:=n+1;
  r := public.cortesia_status(a); if r <> 'ok' then raise exception 'K9 %', r; end if; n:=n+1;
  reset role;
  raise exception 'TESTES_OK %', n;
end $$;

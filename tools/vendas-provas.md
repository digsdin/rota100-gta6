# Vendas (Cakto) — tabela de provas

Atualizada em 15/12/2026 (v0.52.0). "Provado" = há teste automatizado ou passo reproduzível com resultado registrado.

## Onde vive cada peça
| Peça | Onde | Versionado em |
|---|---|---|
| Webhook Cakto (id 95709, eventos purchase_approved, refund, refund_requested, chargeback) | Painel/API da Cakto | este arquivo |
| Edge Function `cakto-webhook` (verify_jwt off) | Supabase | `supabase/functions/cakto-webhook/index.ts` |
| Validação de assinatura, janela de tempo, liberação/revogação | Banco (`vendas_processar_webhook`) | `supabase/migrations/20261215_vendas_webhook_cakto.sql` |
| Status do comprador e limite de aparelhos | Banco (`comprador_status`, `comprador_liberar_aparelhos`) | `supabase/migrations/20261215b_vendas_comprador_aparelhos.sql` |
| Login do comprador (link no e-mail, modelo padrão do Supabase) | Supabase Auth + `compra.js` | `compra.js` (ainda escondido: só abre por `#comprador`) |
| Cortesia de quem já usava (por aparelho) — DESLIGADA (só comprador) | Banco (`cortesia_registrar`, `cortesia_status`) | `supabase/migrations/20261215c_vendas_cortesia.sql` |
| Preço e link de compra | `loja.js` (R$ 20 provisório) + oferta Cakto `j5syaw5` | `loja.js` |

## Segredos (nenhum no repo nem no cliente)
| Segredo | Onde | Quem acessa |
|---|---|---|
| `cakto_webhook_secret` | Vault do Supabase | quem entra no painel do Supabase; a Cakto (gera e mostra no painel dela) |
| `vendas_email_pepper` (HMAC do e-mail) | Vault do Supabase | quem entra no painel do Supabase |
| service_role do Supabase | variável automática da Edge Function | Supabase |
A chave `sb_publishable_…` no código é pública por desenho e não dá acesso a nenhuma tabela de vendas.

## Provas
| # | Camada | Como foi testado | Resultado | Evidência |
|---|---|---|---|---|
| 1 | Assinatura HMAC (header `X-Cakto-Signature`) | SQL: segredo errado, corpo alterado, sem assinatura | Recusado, nada liberado | `supabase/tests/vendas_webhook.sql` (TESTES_OK 24) |
| 1 | Replay (timestamp velho > 300 s) | SQL e ataque à URL real | Recusado | idem + `tests/test_vendas.py` |
| 1 | Evento real da Cakto aceito | Evento de teste da Cakto em 15/12/2026 17:34 | Assinatura aceita; ignorado por ser produto de exemplo | linha em `vendas_eventos` (`ignorado:outro_produto`) |
| 1 | Idempotência | SQL: mesmo evento 2x | Uma compra só, segundo marcado `duplicado` | `vendas_webhook.sql` |
| 1 | Auditoria sem dado pessoal | SQL: nenhuma linha com `@`; e-mail só como HMAC | OK | `vendas_webhook.sql` |
| 1 | Ataques à URL real (sem assinatura, chutada, só `secret` no corpo, velha, não UTF-8, GET, 300 KB) | HTTP real | 401/400/405/413 sem revelar motivo | `tests/test_vendas.py` |
| 2 | Só o servidor libera | Sessão forjada no localStorage, flags `comprou`/`pro`, `?comprou=1&status=paid#comprador` | `sem_login`; sessão descartada | `tests/test_compra.py` |
| 2 | Logado sem compra não acessa | SQL com JWT simulado | `sem_compra` | `supabase/tests/vendas_comprador.sql` (TESTES_OK 15) |
| 2 | Navegador não lê compras/aparelhos nem calcula hash | SQL com papéis `anon`/`authenticated` | Sem permissão | `vendas_comprador.sql` + `vendas_webhook.sql` |
| 3 | Reembolso e chargeback (inclusive MED) revogam | SQL | Revogado; aprovação atrasada não reativa | `vendas_webhook.sql` |
| 3 | Revogação chega ao comprador | SQL: mesmo aparelho, após reembolso | `sem_compra` | `vendas_comprador.sql` |
| 4 | Limite de aparelhos (3 em 30 dias) sem punir celular + PC | SQL: 3 entram, 4º `limite`, aparelho conhecido segue ok, "Usar neste aparelho" libera | OK | `vendas_comprador.sql` |
| 4 | Login por link de ponta a ponta | Link real pedido para o e-mail do dono, aberto, sessão emitida, `comprador_status` com o token, logout | Sessão válida; `sem_compra` (o pedido de teste foi reembolsado — correto) | passo reproduzível, 15/12/2026 17:55 |
| 11 | Cortesia: aparelho antigo segue com acesso depois da virada; aparelho novo não entra | SQL com papel `anon` e `cortesia_ate` no passado | OK | `supabase/tests/vendas_cortesia.sql` (TESTES_OK 9) |
| — | Preço cobrado = preço anunciado | Oferta Cakto j5syaw5 alterada para R$ 20 via API em 15/12/2026 18:03 e relida | `price: 20`, BRL, ativa, vitalícia | resposta da API (request mcp_e19fc5b0) |
| 4 | Link do e-mail volta para o app | `verify` com token inválido, com e sem `redirect_to`, em 15/12/2026 18:13 | Os dois redirecionam para `https://digsdin.github.io/rota100-gta6/#error=…` (Site URL ajustada pelo Diego); `compra.js` mostra "link venceu" | passo reproduzível |
| B | Dono com o e-mail real cadastrado (HMAC) | SQL com o usuário de login real do Diego: 5 aparelhos | Todos `ok`, 0 aparelhos contados | 15/12/2026 18:12 |
| B | Dono: acesso sem compra, fora do limite de aparelhos (papel no servidor, e-mail só em HMAC) | SQL: 6 aparelhos ok, nenhum contado | OK (falta cadastrar o e-mail real) | `supabase/tests/vendas_dono.sql` (TESTES_OK 8) |
| 6 | Erro não revela se um e-mail comprou | Código vai para qualquer e-mail; "sem compra" só aparece depois de provar o e-mail | Por desenho (revisado no código) | `compra.js` |
| — | Save escondido | Playwright: sem menu, sem tela, `#save` não abre, nenhum texto; progresso do save intacto | OK | `tests/test_save_oculto.py` |

## NÃO provado ainda
| Camada | Motivo |
|---|---|
| Compra real → acesso → reembolso → acesso revogado, de ponta a ponta | Precisa de uma compra de teste nova com o webhook no ar (etapa 5) |
| Volume de e-mails de acesso | **Bateu no limite**: em 15/12/2026 18:10 o Supabase respondeu 429 ao 3º link em ~30 min. Sem SMTP próprio, compradores vão ficar sem link nos horários de pico |
| Rate limit da verificação de compra | Só existe o limite padrão do Supabase Auth para envio/verificação de código; não medido |
| Expiração/renovação de sessão | Usa o padrão do Supabase (token de 1 h + renovação); não testado de ponta a ponta |
| Desistência de pedido de reembolso | A doc da Cakto não diz se reenvia `purchase_approved`; a lógica aceita, mas não dá para provar |
| LGPD/termos/política de reembolso para venda | Etapa 4 |
| Conteúdo protegido (o guia ainda está público no repo) | Etapa 3 |

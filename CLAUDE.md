# Rota 100% — contexto para o Claude Code

App de fã (não oficial) de GTA VI em português: guia de rota sem spoiler, PWA estático.
Site: https://digsdin.github.io/rota100-gta6/ (publica a partir de `main`). Dono: Diego.
Estado: v0.52.0, service worker `r100-v102` (confira o topo de NEWS em p4.js).

## Regras permanentes (do Diego)
- Preservar o progresso dos usuários em qualquer mudança (localStorage `gta6r2`, objeto global `S`, salvo com `save()`).
- Português; mobile-first (testar 360 e 390 px); alvos de toque de 44 px; antissopoiler por capítulo em tudo que for novo.
- Nada de copiar arte, fonte, texto ou base de pontos de MapGenie, IGN, GTABase ou Leonida Pocket. Dados abertos/comunitários com crédito (CC BY).
- Decisão de 15/12/2026 (do Diego): o app vai fechar — acesso completo só por compra única na Cakto (R$ 20, configurável num lugar só), sem modo grátis. Reembolso: 7 dias (CDC). Páginas `i/` ficam no Google só com título + chamada para comprar. Usuários atuais: SEM cortesia ("só comprador", Diego 15/12/2026) — flag `cortesia:false` em flags.js e `cortesia_ate` já gravado no banco; progresso deles fica no aparelho. Preço R$ 20 provisório em `loja.js` (e na oferta Cakto j5syaw5). Login por link no e-mail (modelo padrão do Supabase, decisão do Diego). Promessas de "grátis para sempre" não valem mais. Decisão de produto é do Diego: perguntar antes.
- Uma etapa por vez, um commit por etapa, CI verde antes de seguir; listar o que ficou de fora e riscos.
- Código de sincronia é chave de acesso: nunca mostrar em live/print.

## Como publicar
1. Mudou um arquivo referenciado no `index.html`? Suba o `?v=` dele no `index.html` E no `sw.js` (lista SHELL), e suba `V="r100-vNN"` no `sw.js` (é o que faz o aviso de versão nova aparecer).
2. Entrada nova no topo de `NEWS` em `p4.js` (`["data","v0.N.0 · Título",[itens]]`); a versão do app é `0.<NEWS.length>.0`.
3. Rodar os testes (todos rodam no CI em `.github/workflows/check.yml`):
   `python tests/check.py && python tests/test_backup.py && python tests/test_links.py && python tests/test_paginas.py && python tests/test_a11y.py && python tests/test_regressao.py`
   (Playwright/Chromium; `test_regressao` leva ~2 min.)
4. Commit em `main` com co-autoria do Claude e push; conferir o CI.

## Mapa do código
- `index.html` (casca), `app.css`, `app.js` (script principal antigo: `CH` capítulos/missões, `IS` passos, `REQ` pesos do 100%, `totals()`).
- `dados/db-*.js`: painéis do Banco de dados (o app monta `window.PONTOS` lendo esses painéis em `p1.js`).
- `p1.js` (PONTOS, `window.R100`: ficha, isDone/setDone, CATS, B bairros), `p2.js` (busca global), `p3.js`, `p4.js` (troféus, cheats, NEWS, registro do SW).
- Mapa: `mapa2.js` (mapa principal, agrupamento, filtros), `mapzoom.js` (zoom/blocos, `window.mzAttach`), `mapa/` (imagem e blocos do mapa YANIS/GTADB, CC BY 4.0).
- Posições: `dados/posicoes.js` gerado por `tools/posicoes.py` a partir de `tools/casamento.json` (Open GTA 6 Map, CC BY 4.0) + `tools/revisao.json`. Selos: exata / aproximada / região.
- Camadas: `dados/camadas.js` e `dados/camadas-extra.js` (opcionais, sob demanda) gerados por `tools/camadas.py`; lógica em `mapa-camadas.js`. Fotos em `fotos/ogm/`.
- Revisão de casamento: `tools/revisao.html` (interno) → exporta `revisao.json` → `python tools/posicoes.py`.
- Sincronização com a fonte: `python tools/sync_ogm.py` → `tools/diff-ogm.md` (só aplica com `--aplicar`).
- Páginas de item: `i/<id>.html` + `sitemap.xml` por `tools/gerar_paginas.py tools/pontos.json` (o teste falha se faltar página).
- Telas extras: `conteudo.js` (guia por missão, Garagem, troféus automáticos, print da comunidade, busca de missões), `jornada.js` (Sua jornada + Termos), `pro.js` (página Pro, lista de espera, métricas), `config.js`, `sync.js` (mescla em 3 vias), `passo.js`, `cards.js`, `onda6.js` (Hoje), `onda2.js` (menu), `ui.js` (navegação/hash), `a11y.js`.

## Backend (Supabase, projeto `mdtpkqlhkcneoojkjdac`, sa-east-1)
Chave publicável no código é pública. RPCs anônimas: `get_progress`/`put_progress` (sincronia), `send_feedback`, `entrar_lista` (lista de espera, só inserção), `registrar_uso` (métrica diária com id aleatório de 30 dias). Tabelas `fotos_comunidade` + `moderacao` (prints: envio em `envios/pendentes/`, aprovar copiando para o bucket `fotos` e marcando `aprovada`).

## Vendas (Cakto) — etapas 1 e 2 (ver tools/vendas-provas.md)
- Webhook Cakto id 95709 → Edge Function `cakto-webhook` (verify_jwt off) → RPC `vendas_processar_webhook` (só service_role).
- A assinatura `X-Cakto-Signature` (HMAC-SHA256 de `{ts}.{corpo}`, janela 300 s) é validada NO BANCO; segredos só no Vault: `cakto_webhook_secret`, `vendas_email_pepper`. Nunca no repo nem no cliente.
- Tabelas `vendas_compras` (e-mail só como HMAC), `vendas_eventos` (auditoria sem dado pessoal), `vendas_config`. anon/authenticated sem acesso.
- Eventos: purchase_approved(paid) libera; refund/chargeback (inclui MED) revogam em definitivo; refund_requested revoga e volta se vier nova aprovação.
- Testes: `supabase/tests/vendas_webhook.sql` (rodar no SQL do Supabase; espera `TESTES_OK 24`, desfaz tudo) e `tests/test_vendas.py` (ataques à URL real).
- Etapa 2: `compra.js` (login por código, `window.R100Compra.status()`; ESCONDIDO, só abre por `#comprador`), RPC `comprador_status` (limite 3 aparelhos/30 dias em `vendas_config`). Testes: `supabase/tests/vendas_comprador.sql` (TESTES_OK 15), `tests/test_compra.py`.
- Próximas etapas: 3 conteúdo protegido fora do repo público, 4 página de venda/virada, 5 prova ponta a ponta com compra de teste + reembolso.

## Pendências conhecidas
- Revisão manual dos 393 prováveis e 155 ambíguos (ferramenta pronta).
- Códigos de botão dos cheats sem fonte confiável; preço/local na Garagem sem fonte aberta.
- Fotos do Open GTA 6 Map: são prints do jogo (© Rockstar), não CC BY — decisão do Diego foi usar com crédito; vale pedir autorização ao autor.
- Próximo pedido anunciado: importação de save, somente leitura e 100% local.

## Analisar meu save (somente leitura, 100% local) — ESCONDIDO
- Desde v0.51.0 a chave `save` em `flags.js` está desligada: sem menu, sem tela, novidades filtradas. Testes ligam com localStorage `r100_save=1`. Não citar o save em texto público sem o Diego aprovar. `tests/test_save_oculto.py` garante.
- `save.js`: leitor próprio (clean-room). Etapa 1 pronta: detecção por conteúdo (ZIP de perfil, ASAV, JSAV), prévia pelo cabeçalho ASAV v2 (título, slot, data, % da história em 0x158, índice de missão em 0x155), erros específicos.
- Etapa 2 pronta: leitor JSAV próprio; % geral, % da história e 15 linhas do checklist provadas em `tools/save-provas.md` (posições no grupo 103 da tabela 0x0d49085d do bloco 0x0635cbd9). Linha sem prova não entra.
- Etapa 4 pronta: marcar no progresso só contadores (S.save.r, união pelo maior valor em `val()` do app.js), prévia, confirmação, cópia em `r100bkAntesSave`, desfazer (S.save.hist). Etapa 3 (ASAV) bloqueada: ver tools/save-provas.md.
- Teste com JSAV real (fora do repo): `SAVE_JSAV=/caminho/SARC0015.jsav python tests/test_save.py`.
- Proibido copiar/traduzir código ou tabelas de Save Garage, ViceHex, GTA-VI-Save-Lab, GarlicTransfer, Astra XO (GPL-3.0) ou do codec do alfizari (sem licença).
- Testes: `tests/test_save.py` com saves sintéticos de `tests/fixtures/gerar_saves.py`. Save real só fora do repo: `SAVE_REAL=/caminho/0009000000000001.zip python tests/test_save.py`.

## Regras duras (auditoria Muse, 20/12/2026)
O Claude Code não trata mais a memória automática (MEMORY.md) como instrução obrigatória; regra que não pode quebrar mora aqui, no CLAUDE.md. As regras abaixo já estavam espalhadas neste arquivo e foram reunidas aqui para valerem como trava:
- Acesso completo pago via Cakto, R$ 20, reembolso de 7 dias, sem modo grátis e sem cortesia para usuários atuais. Enquanto o fechamento pago não estiver no ar e auditado, nenhum texto público pode anunciar o app como pago nem prometer grátis.
- Importação de save oculta da interface (flag `save` desligada em flags.js), sem apagar código nem testes, e sem prometer a importação em divulgação até o Diego mandar voltar. Leitura do save sempre local, somente leitura e clean-room.
- Guia antissopoiler por capítulo em tudo que for novo.
- Não copiar arte, fonte, texto ou base de pontos de concorrente ou da Rockstar — só dados abertos/comunitários com crédito.
- Stop hook em `.claude/settings.json` roda a suíte rápida ao encerrar; teste quebrado bloqueia o encerramento (exit 2). Não remover o hook sem o Diego aprovar.

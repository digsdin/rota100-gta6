"""As páginas de compartilhamento (i/<id>.html) precisam cobrir exatamente os itens do app.
Se falhar: rode o app, exporte PONTOS para tools/pontos.json e execute python tools/gerar_paginas.py tools/pontos.json."""
import json,pathlib,sys
from playwright.sync_api import sync_playwright
RAIZ=pathlib.Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    pg.route("**/*",lambda r:r.continue_() if r.request.url.startswith("file:") else r.abort())
    pg.goto((RAIZ/"index.html").as_uri());pg.wait_for_timeout(1500)
    ids=set(pg.evaluate("()=>PONTOS.map(p=>p.id)"));b.close()
pag={f.stem for f in (RAIZ/"i").glob("*.html")}
faltam,sobram=sorted(ids-pag),sorted(pag-ids)
print(f"itens {len(ids)} · páginas {len(pag)}")
if faltam or sobram:
    print("faltam páginas:",faltam[:20]);print("páginas sem item:",sobram[:20]);sys.exit(1)
print("OK")

"""Gera i/<id>.html: uma página leve por item, com meta tags próprias (título, descrição antissopoiler, og:image da identidade)
que abre o app na ficha (#item=). Entrada: JSON com id, nome, cat, bairro, cap (exportado de window.PONTOS). Uso: python tools/gerar_paginas.py pontos.json"""
import json,sys,html,os
BASE="https://digsdin.github.io/rota100-gta6/"
d=json.load(open(sys.argv[1]))
os.makedirs("i",exist_ok=True)
for f in os.listdir("i"):
    if f.endswith(".html"):os.remove(os.path.join("i",f))
urls=[]
for p in d:
    cap=int(p.get("cap") or 1);cat=p["cat"];bai=p["bairro"]
    # antissopoiler: nome do item só aparece no Capítulo 1; depois, só categoria e capítulo
    tit=(f'{p["nome"]} · {cat}' if cap<=1 else f'{cat} do Capítulo {cap}')+" | Rota 100%"
    desc=(f'{cat}'+(f' em {bai}' if bai and cap<=1 else '')+f', Capítulo {cap} de GTA 6. Veja onde fica no guia de rota sem spoiler Rota 100%. App de fã, não oficial.')
    url=f'{BASE}i/{p["id"]}.html';app=f'../#item={p["id"]}'
    e=html.escape
    open(f'i/{p["id"]}.html','w').write(f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(tit)}</title><meta name="description" content="{e(desc)}"><link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Rota 100%"><meta property="og:title" content="{e(tit)}"><meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}icons/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0d1021"><meta http-equiv="refresh" content="0;url={app}">
<style>body{{margin:0;font:16px system-ui,sans-serif;background:#0d1021;color:#fff;display:grid;place-items:center;min-height:100vh;text-align:center;padding:16px}}a{{color:#ff8a3d;display:inline-block;min-height:44px;line-height:44px}}</style></head>
<body><main><h1>{e(tit.replace(" | Rota 100%",""))}</h1><p>{e(desc)}</p><a href="{app}">Abrir no Rota 100%</a></main><script>location.replace({json.dumps(app)})</script></body></html>
''')
    urls.append(url)
open("sitemap.xml","w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>'+BASE+'</loc></url>\n'+"".join(f"<url><loc>{u}</loc></url>\n" for u in urls)+"</urlset>\n")
open("robots.txt","w").write(f"User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n")
print(len(urls))

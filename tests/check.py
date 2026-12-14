"""Teste de controle (DMAIC): abre todas as abas no celular e no PC e falha se algo piorar."""
import json, pathlib, sys
from playwright.sync_api import sync_playwright
URL = (pathlib.Path(__file__).resolve().parent.parent / "index.html").as_uri()
LIM = {"erros": 0, "overflow": 0, "textos_pequenos": 0, "controles_pequenos": 0, "elementos_ao_abrir": 11300, "secoes_menu": 10}
JS = """(()=>{const vis=e=>e.getClientRects().length;let tp=0,cp=0;
document.querySelectorAll('body *:not(svg *)').forEach(e=>{if(!vis(e))return;const t=[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim());const fz=parseFloat(getComputedStyle(e).fontSize);if(t&&fz>0&&fz<12)tp++});
document.querySelectorAll('.view.on button,.view.on input,.view.on select').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.height&&e.type!=='checkbox'&&r.height<43.5)cp++});
return [tp,cp,document.documentElement.scrollWidth>innerWidth]})()"""
res, falhas = {}, []
import re as _re
_h=(pathlib.Path(__file__).resolve().parent.parent/"index.html").read_text();_w=(pathlib.Path(__file__).resolve().parent.parent/"sw.js").read_text()
_hr=set(_re.findall(r'(?:src|href)="([^"]+\?v=\d+)"',_h));_wr=set(x[2:] for x in _re.findall(r'"(\./[^"]+\?v=\d+)"',_w))
if _hr!=_wr: falhas.append(f"precache do sw.js desalinhado: faltam {sorted(_hr-_wr)}, sobram {sorted(_wr-_hr)}")
with sync_playwright() as p:
    b = p.chromium.launch()
    for W in (390, 1280):
        pg = b.new_page(viewport={"width": W, "height": 900}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.route("**/*", lambda r: r.continue_() if r.request.url.startswith("file:") else r.abort())
        pg.goto(URL); pg.wait_for_timeout(1000)
        pg.evaluate("S.onbDone=1;document.getElementById('onb').classList.remove('on')")
        r = {"elementos_ao_abrir": pg.evaluate("document.querySelectorAll('*:not(svg.ic):not(svg.ic *)').length"),
             "secoes_menu": pg.evaluate("document.querySelectorAll('.nav9 .g9').length"),
             "textos_pequenos": 0, "controles_pequenos": 0, "overflow": 0}
        for v in pg.evaluate("[...document.querySelectorAll('#side nav button[data-v]')].map(b=>b.dataset.v)"):
            pg.evaluate(f"document.querySelector('#side nav button[data-v=\"{v}\"]').click()"); pg.wait_for_timeout(120)
            tp, cp, ov = pg.evaluate(JS)
            r["textos_pequenos"] += tp; r["controles_pequenos"] += cp; r["overflow"] += int(ov)
            if ov: falhas.append(f"{W}px aba {v}: rolagem lateral")
        r["erros"] = len(errs); falhas += [f"{W}px erro: {e}" for e in errs]
        for k, lim in LIM.items():
            if r[k] > lim: falhas.append(f"{W}px {k}={r[k]} (limite {lim})")
        res[W] = r
    b.close()
print(json.dumps(res, indent=1, ensure_ascii=False))
if falhas: print("FALHOU:\n- " + "\n- ".join(falhas)); sys.exit(1)
print("OK")

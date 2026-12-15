"""Teste de controle (DMAIC): abre todas as abas no celular e no PC e falha se algo piorar.

Alvos de toque: mede largura E altura de botoes, campos, selects e links-botao
em TODA a pagina (sidebar, topbar, barra inferior, barra de capitulo e views),
nao so dentro da .view -- o botao de esconder o menu lateral escapava disso.
Excecoes (WCAG 2.5.8): checkbox/radio sao medidos pelo rotulo que os envolve;
links em texto corrido (dentro de p/li/small) nao sao medidos, so links-botao.
Area expandida por ::after conta no tamanho efetivo.
"""
import json, pathlib, sys
from playwright.sync_api import sync_playwright
URL = (pathlib.Path(__file__).resolve().parent.parent / "index.html").as_uri()
LIM = {"erros": 0, "overflow": 0, "textos_pequenos": 0, "controles_pequenos": 0, "elementos_ao_abrir": 11400, "secoes_menu": 10}
JS = """(()=>{const vis=e=>e.getClientRects().length;let tp=0,cp=0;const ruins=[];
document.querySelectorAll('body *:not(svg *)').forEach(e=>{if(!vis(e))return;const t=[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim());const fz=parseFloat(getComputedStyle(e).fontSize);if(t&&fz>0&&fz<12)tp++});
const eff=e=>{const r=e.getBoundingClientRect();let w=r.width,h=r.height;
 try{const a=getComputedStyle(e,'::after');if(a&&a.position==='absolute'&&a.content!=='none'){
  const px=v=>{const n=parseFloat(v);return isNaN(n)?0:Math.abs(Math.min(0,n))};
  h+=px(a.top)+px(a.bottom);w+=px(a.left)+px(a.right)}}catch(x){}
 return[w,h]};
const mede=e=>{if(!vis(e))return;const[w,h]=eff(e);if(w>0&&h>0&&(w<43.5||h<43.5)){cp++;
 ruins.push(e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+'.'+String(e.className).split(' ')[0]+' '+Math.round(w)+'x'+Math.round(h))}};
document.querySelectorAll('button,input,select').forEach(e=>{
 if(['checkbox','radio','hidden','file'].includes(e.type))return;mede(e)});
document.querySelectorAll('label:has(> input[type=checkbox])').forEach(mede);
document.querySelectorAll('a[href]').forEach(e=>{
 if(e.closest('p,li,small')&&!e.matches('.cat,.bigbtn,.plink,.mapCred a'))return;mede(e)});
return [tp,cp,document.documentElement.scrollWidth>innerWidth,ruins.slice(0,8)]})()"""
res, falhas = {}, []
import re as _re
_h=(pathlib.Path(__file__).resolve().parent.parent/"index.html").read_text();_w=(pathlib.Path(__file__).resolve().parent.parent/"sw.js").read_text()
_hr=set(_re.findall(r'(?:src|href)="([^"]+\?v=\d+)"',_h));_wr=set(x[2:] for x in _re.findall(r'"(\./[^"]+\?v=\d+)"',_w))
if _hr!=_wr: falhas.append(f"precache do sw.js desalinhado: faltam {sorted(_hr-_wr)}, sobram {sorted(_wr-_hr)}")
with sync_playwright() as p:
    b = p.chromium.launch()
    for W in (360, 390, 1280):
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
            tp, cp, ov, ruins = pg.evaluate(JS)
            r["textos_pequenos"] += tp; r["controles_pequenos"] += cp; r["overflow"] += int(ov)
            if ov: falhas.append(f"{W}px aba {v}: rolagem lateral")
            if ruins: falhas.append(f"{W}px aba {v}: alvos < 44px: {', '.join(ruins)}")
        r["erros"] = len(errs); falhas += [f"{W}px erro: {e}" for e in errs]
        for k, lim in LIM.items():
            if r[k] > lim: falhas.append(f"{W}px {k}={r[k]} (limite {lim})")
        res[W] = r
    b.close()
print(json.dumps(res, indent=1, ensure_ascii=False))
if falhas: print("FALHOU:\n- " + "\n- ".join(falhas)); sys.exit(1)
print("OK")

"""Acessibilidade no CI: axe-core (regras WCAG A/AA) nas telas principais em 390px, foco visível em todo controle,
nome acessível em botões/links, e Esc fechando ficha, busca e diálogos com o foco voltando para quem abriu."""
import pathlib,sys,json
from playwright.sync_api import sync_playwright
RAIZ=pathlib.Path(__file__).resolve().parent.parent;AXE=(RAIZ/"tests/vendor/axe.min.js").read_text()
TELAS=["home","ordem","rota","mapa2","db","cats2","eggs","garagem","inicio","trofeus","jornada","termos","pro","save"]
IGN={"region","landmark-one-main","page-has-heading-one"}  # regras de página inteira; o teste roda por tela
erros=[]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={"width":390,"height":844});pg.add_init_script("localStorage.setItem('r100_save','1')")
    pg.route("**/*",lambda r:r.continue_() if r.request.url.startswith("file:") else r.abort())
    pg.goto((RAIZ/"index.html").as_uri());pg.wait_for_timeout(1500)
    pg.evaluate("()=>{document.getElementById('onb')?.classList.remove('on');S.onbDone=1;save()}");pg.add_script_tag(content=AXE)
    for v in TELAS:
        pg.evaluate(f"()=>document.querySelector('#side nav button[data-v=\"{v}\"]').click()");pg.wait_for_timeout(700)
        r=pg.evaluate("""async()=>{const r=await axe.run(document.querySelector('main > section.view.on')||document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']},resultTypes:['violations']});
          return r.violations.map(v=>({id:v.id,n:v.nodes.length,ex:v.nodes.slice(0,2).map(x=>x.target.join(' '))}))}""")
        r=[x for x in r if x["id"] not in IGN]
        for x in r:erros.append(f"{v}: {x['id']} ({x['n']}) ex {x['ex']}")
        # foco visivel: cada controle focável visível precisa mudar outline/box-shadow ao focar
        sem=pg.evaluate("""()=>{const L=[...document.querySelectorAll('main > section.view.on button, main > section.view.on a[href], main > section.view.on input, main > section.view.on select, main > section.view.on summary')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&getComputedStyle(e).visibility!=='hidden'}).slice(0,60);
          const out=[];for(const e of L){e.focus({preventScroll:true});if(document.activeElement!==e)continue;const s=getComputedStyle(e);const ok=(s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>=2)||/rgb/.test(s.boxShadow);if(!ok)out.push(e.outerHTML.slice(0,80))}document.activeElement.blur();return out}""")
        for x in sem[:3]:erros.append(f"{v}: sem foco visível: {x}")
    # Esc + volta do foco
    pg.evaluate("()=>document.querySelector('#side nav button[data-v=\"home\"]').click()");pg.wait_for_timeout(500)
    pg.focus("#hBus");pg.keyboard.press("Enter");pg.wait_for_timeout(300);pg.keyboard.press("Escape");pg.wait_for_timeout(300)
    st=pg.evaluate("()=>[document.getElementById('srch').classList.contains('on'),document.activeElement.id]")
    if st[0] or st[1]!="hBus":erros.append(f"busca: Esc {st}")
    pg.evaluate("()=>{const b=document.createElement('button');b.id='abreF';b.textContent='x';document.querySelector('main > section.view.on').prepend(b);b.onclick=()=>R100.ficha(PONTOS[0])}")
    pg.focus("#abreF");pg.keyboard.press("Enter");pg.wait_for_timeout(500);pg.keyboard.press("Escape");pg.wait_for_timeout(300)
    st=pg.evaluate("()=>[document.getElementById('ficha').classList.contains('on'),document.activeElement.id]")
    if st[0] or st[1]!="abreF":erros.append(f"ficha: Esc {st}")
    pg.evaluate("()=>R100.guiaMissao('Gear Up')");pg.keyboard.press("Escape");pg.wait_for_timeout(200)
    if pg.evaluate("()=>!!document.querySelector('dialog[open]')"):erros.append("guia: Esc não fecha")
    b.close()
print("\n".join(erros) or "nenhum problema")
sys.exit(1 if erros else 0)

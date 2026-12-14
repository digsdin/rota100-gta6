"""Links diretos e recarregar: cada endereço abre a tela certa numa carga nova (inclusive #item= com id real)."""
import pathlib,sys
from playwright.sync_api import sync_playwright
RAIZ=pathlib.Path(__file__).resolve().parent.parent;base=(RAIZ/"index.html").as_uri()
CASOS={"":"home","#home":"home","#rota":"rota","#ordem":"ordem","#mapa":"mapa2","#rotamapa":"mapa","#garagem":"garagem","#inicio":"home","#eggs":"eggs","#trofeus":"trofeus"}
erros=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for h,v in CASOS.items():
        pg=b.new_page();pg.route("**/*",lambda r:r.continue_() if r.request.url.startswith("file:") else r.abort())
        pg.goto(base+h);pg.wait_for_timeout(1300);a=pg.evaluate("()=>document.querySelector('main > section.view.on')?.id")
        if h and h!="#inicio":
            pg.reload();pg.wait_for_timeout(1300);a2=pg.evaluate("()=>document.querySelector('main > section.view.on')?.id")
        else:a2=a
        print(f"{h or '(sem hash)'} -> {a} / recarregado {a2}");(a==v and a2==v) or erros.append(h);pg.close()
    pg=b.new_page();pg.route("**/*",lambda r:r.continue_() if r.request.url.startswith("file:") else r.abort())
    pid=None
    pg.goto(base);pg.wait_for_timeout(1300);pid=pg.evaluate("()=>PONTOS.find(p=>(p.cap||1)===1).id");pg.close()
    pg=b.new_page();pg.route("**/*",lambda r:r.continue_() if r.request.url.startswith("file:") else r.abort())
    pg.goto(base+"#item="+pid);pg.wait_for_timeout(1800)
    ok=pg.evaluate("id=>{const f=document.getElementById('ficha');return f.classList.contains('on')&&f.dataset.pid===id}",pid)
    print(f"#item={pid} -> ficha aberta: {ok}");ok or erros.append("#item")
    b.close()
if erros:print("FALHOU:",erros);sys.exit(1)
print("OK")

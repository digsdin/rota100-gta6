"""Regressão do progresso:
1. backup exportado pela v0.20.0 (tests/fixtures/backup_v0.20.json, gerado pelo próprio app daquela versão) importa pela tela de Configurações e mantém tudo;
2. sincronia entre dois aparelhos (nuvem simulada): marcações diferentes nos dois não se perdem, e desmarcar também sincroniza."""
import json,pathlib,sys
from playwright.sync_api import sync_playwright
RAIZ=pathlib.Path(__file__).resolve().parent.parent;URL=(RAIZ/"index.html").as_uri();FIX=RAIZ/"tests/fixtures/backup_v0.20.json"
falhas=[]
def ok(c,n):print(("OK  " if c else "FALHOU ")+n);c or falhas.append(n)
def contem(a,b):  # tudo que estava em a continua igual em b
    if isinstance(a,dict):return isinstance(b,dict) and all(k in b and contem(v,b[k]) for k,v in a.items())
    return a==b
old=json.loads(json.loads(FIX.read_text())["dados"]["gta6r2"])
with sync_playwright() as p:
    b=p.chromium.launch()
    # ---- 1. backup v0.20
    pg=b.new_page(viewport={"width":390,"height":900});pg.route("**/*",lambda r:r.continue_() if r.request.url.startswith("file:") else r.abort())
    pg.goto(URL);pg.wait_for_timeout(1200);pg.evaluate("()=>{document.getElementById('onb')?.classList.remove('on');document.querySelector('#side nav button[data-v=\"config\"]').click()}");pg.wait_for_timeout(300)
    pg.set_input_files("#cfImp",str(FIX));pg.wait_for_timeout(400)
    with pg.expect_navigation():pg.click("#cfDlg [data-ok='1']")
    pg.wait_for_timeout(1500)
    novo=pg.evaluate("()=>JSON.parse(localStorage.getItem('gta6r2'))")
    faltou=[k for k in old if k!="dia" and not contem(old[k],novo.get(k))]
    ok(not faltou,f"backup v0.20: todos os {len(old)} campos do progresso mantidos {faltou or ''}")
    ok(pg.evaluate("()=>Object.values(S.m).filter(Boolean).length")==10,"backup v0.20: 10 missões continuam marcadas")
    ok(pg.evaluate("()=>S.notas&&S.notas.t0==='peguei com a Lucia'"),"backup v0.20: nota do item mantida")
    pg.close()
    # ---- 2. sincronia entre dois aparelhos
    nuvem={}
    def rpc(route):
        body=json.loads(route.request.post_data or "{}");fn=route.request.url.rsplit("/",1)[1]
        if fn=="get_progress":d=nuvem.get(body["p_id"]);route.fulfill(status=200,content_type="application/json",body=json.dumps([{"data":d}] if d else []))
        elif fn=="put_progress":nuvem[body["p_id"]]=body["p_data"];route.fulfill(status=200,content_type="application/json",body="null")
        else:route.abort()
    ID="11111111-2222-4333-8444-555555555555"
    def aparelho():
        c=b.new_context(viewport={"width":390,"height":900});c.route("**/rest/v1/rpc/*",rpc)
        c.route("**/*",lambda r:r.continue_() if r.request.url.startswith("file:") else r.fallback())
        c.add_init_script(f"try{{localStorage.setItem('gta6sync','{ID}');localStorage.setItem('gta6syncOn','1')}}catch(e){{}}")
        pg=c.new_page();pg.goto(URL);pg.wait_for_timeout(2500);return pg
    A=aparelho()
    A.evaluate("()=>{S.m['0-1']=true;save()}");A.wait_for_timeout(4000)
    B=aparelho()  # B entra e puxa o que A já tinha
    ok(B.evaluate("()=>!!S.m['0-1']"),"sincronia: B recebe a marcação feita em A")
    # os dois marcam coisas diferentes quase ao mesmo tempo
    A.evaluate("()=>{S.m['1-1']=true;save()}");B.evaluate("()=>{S.m['2-1']=true;save()}");A.wait_for_timeout(4500);B.wait_for_timeout(4500)
    A.evaluate("()=>{S.m['3-1']=true;save()}");A.wait_for_timeout(4500)
    d=json.loads(nuvem[ID]["gta6r2"])["m"]
    ok(all(d.get(k) for k in ["0-1","1-1","2-1","3-1"]),f"sincronia: nuvem tem as marcações dos dois aparelhos ({sorted(k for k,v in d.items() if v)})")
    A.evaluate("()=>{S.m['0-1']=false;save()}");A.wait_for_timeout(4500)
    d=json.loads(nuvem[ID]["gta6r2"])["m"]
    ok(not d.get("0-1") and d.get("2-1"),"sincronia: desmarcar em A sincroniza sem perder o que veio de B")
    B.reload();B.wait_for_timeout(3000)
    ok(B.evaluate("()=>!S.m['0-1']&&!!S.m['3-1']&&!!S.m['2-1']"),"sincronia: B recarregado fica igual à nuvem")
    b.close()
if falhas:print("FALHOU:\n- "+"\n- ".join(falhas));sys.exit(1)
print("OK")

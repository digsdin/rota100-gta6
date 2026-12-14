"""Mede desempenho num celular mediano simulado (CPU 4x mais lenta, 390x844): primeira pintura, app pronto, abertura do mapa e rolagem.
Uso: python tests/perf.py [rótulo]  → imprime e grava tests/perf.json"""
import json,pathlib,sys,time
from playwright.sync_api import sync_playwright
RAIZ=pathlib.Path(__file__).resolve().parent.parent
def medir():
    with sync_playwright() as p:
        b=p.chromium.launch();c=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2,is_mobile=True,has_touch=True)
        pg=c.new_page();cdp=c.new_cdp_session(pg);cdp.send("Emulation.setCPUThrottlingRate",{"rate":4})
        pg.route("**/*",lambda r:r.continue_() if r.request.url.startswith("file:") else r.abort())
        pg.add_init_script("window.__lt=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>__lt.push(e.duration))).observe({type:'longtask',buffered:true})")
        t=time.time();pg.goto((RAIZ/"index.html").as_uri(),wait_until="load");load=(time.time()-t)*1000
        fcp=pg.evaluate("()=>(performance.getEntriesByName('first-contentful-paint')[0]||{}).startTime||0")
        pg.wait_for_timeout(1500);pg.evaluate("()=>document.getElementById('onb')?.classList.remove('on')")
        lt0=pg.evaluate("()=>__lt.length")
        t=time.time();pg.evaluate("()=>document.querySelector('#side nav button[data-v=\"mapa2\"]').click()")
        pg.wait_for_function("()=>document.querySelectorAll('#m2svg g.m2g').length>0",timeout=20000);mapa=(time.time()-t)*1000
        pg.wait_for_timeout(800)
        pg.evaluate("()=>document.querySelector('#side nav button[data-v=\"db\"]').click()");pg.wait_for_timeout(600);pg.evaluate("()=>{__lt.length=0}")
        t=time.time();pg.evaluate("async()=>{for(let i=0;i<30;i++){scrollBy(0,400);await new Promise(r=>requestAnimationFrame(r))}}");rol=(time.time()-t)*1000
        ltr=pg.evaluate("()=>__lt.filter(d=>d>50).length")
        r={"primeira_pintura_ms":round(fcp),"carga_ms":round(load),"abrir_mapa_ms":round(mapa),"rolagem_30_quadros_ms":round(rol),"travadas_na_rolagem":ltr}
        b.close();return r
if __name__=="__main__":
    lab=sys.argv[1] if len(sys.argv)>1 else "agora";rs=[medir() for _ in range(3)]
    med={k:sorted(x[k] for x in rs)[1] for k in rs[0]}
    f=RAIZ/"tests/perf.json";d=json.loads(f.read_text()) if f.exists() else {};d[lab]=med;f.write_text(json.dumps(d,indent=1,ensure_ascii=False))
    print(lab,med)

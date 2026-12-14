"""Coleta de métricas do app para análise de melhorias e comparação.
Uso: python tests/metrics.py  -> imprime JSON e grava tests/metrics.json
Mede: peso dos arquivos, tempo de carga com CPU 4x mais lenta (celular médio),
elementos na página, tarefas longas, erros, acessibilidade (axe-core, se houver em /tmp/package/axe.min.js),
alvos de toque, textos pequenos, rolagem lateral por aba, e o tamanho do conteúdo (pontos por categoria)."""
import json, pathlib, re, time, os
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / "index.html").as_uri()
AXE = pathlib.Path("/tmp/package/axe.min.js")

def peso():
    html = (ROOT / "index.html").read_text()
    refs = re.findall(r'(?:src|href)="([^"?#]+\.(?:js|css))', html)
    arq = {"index.html": (ROOT / "index.html").stat().st_size}
    for r in refs:
        f = ROOT / r
        if f.exists(): arq[r] = f.stat().st_size
    fontes = sum(f.stat().st_size for f in (ROOT / "fonts").glob("*.woff2"))
    js = sum(v for k, v in arq.items() if k.endswith(".js"))
    css = sum(v for k, v in arq.items() if k.endswith(".css"))
    return {"html_kb": round(arq["index.html"] / 1024), "js_kb": round(js / 1024), "css_kb": round(css / 1024),
            "fontes_kb": round(fontes / 1024), "total_kb": round((sum(arq.values()) + fontes) / 1024),
            "arquivos_js": len([k for k in arq if k.endswith(".js")])}

def medir(pg, W):
    cdp = pg.context.new_cdp_session(pg)
    cdp.send("Emulation.setCPUThrottlingRate", {"rate": 4})
    pg.add_init_script("window.__lt=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__lt.push(e.duration))).observe({type:'longtask',buffered:true})")
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    t0 = time.time(); pg.goto(URL, wait_until="load"); carga = round((time.time() - t0) * 1000)
    pg.wait_for_timeout(800)
    nav = pg.evaluate("(()=>{const n=performance.getEntriesByType('navigation')[0];return {dom_pronto_ms:Math.round(n.domContentLoadedEventEnd),carregado_ms:Math.round(n.loadEventEnd)}})()")
    pg.evaluate("S.onbDone=1;document.getElementById('onb').classList.remove('on')")
    lt = pg.evaluate("window.__lt")
    r = {**nav, "tarefas_longas": len(lt), "maior_tarefa_ms": round(max(lt or [0])),
         "elementos": pg.evaluate("document.querySelectorAll('*:not(svg.ic):not(svg.ic *)').length")}
    abas = pg.evaluate("[...document.querySelectorAll('#side nav button[data-v]')].map(b=>b.dataset.v)")
    tp = ov = pq = 0; troca = []
    for v in abas:
        t = time.time(); pg.evaluate(f"document.querySelector('#side nav button[data-v=\"{v}\"]').click()"); pg.wait_for_timeout(60)
        troca.append((time.time() - t) * 1000)
        a, b, c = pg.evaluate("""(()=>{let tp=0,cp=0;document.querySelectorAll('body *:not(svg *)').forEach(e=>{if(!e.getClientRects().length)return;const t=[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim());const f=parseFloat(getComputedStyle(e).fontSize);if(t&&f>0&&f<12)tp++});
        document.querySelectorAll('.view.on button,.view.on input:not([type=checkbox]),.view.on select').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.height&&r.height<43.5)cp++});return [tp,cp,document.documentElement.scrollWidth>innerWidth]})()""")
        tp += a; pq += b; ov += int(c)
    r.update({"abas": len(abas), "troca_aba_media_ms": round(sum(troca) / len(troca)), "textos_pequenos": tp,
              "controles_pequenos": pq, "abas_com_rolagem_lateral": ov, "erros": len(errs)})
    if AXE.exists() and W == 390:
        pg.add_script_tag(path=str(AXE)); viol = 0; regras = {}
        for v in abas:
            pg.evaluate(f"document.querySelector('#side nav button[data-v=\"{v}\"]').click()"); pg.wait_for_timeout(600)
            for rid, n in pg.evaluate("axe.run(document.querySelector('.view.on'),{resultTypes:['violations']}).then(r=>r.violations.map(v=>[v.id,v.nodes.length]))"):
                viol += n; regras[rid] = regras.get(rid, 0) + n
        r["a11y_violacoes"] = viol; r["a11y_regras"] = regras
    return r

def conteudo(pg):
    return pg.evaluate("""(()=>{const c={};PONTOS.forEach(p=>{c[p.cat]=(c[p.cat]||0)+1});
      return {pontos:PONTOS.length,com_bairro:PONTOS.filter(p=>p.bairro).length,posicao_exata:PONTOS.filter(p=>p.aj).length,posicao_predio:PONTOS.filter(p=>p.ex).length,
      perdiveis:PONTOS.filter(p=>p.perdivel).length,capitulo_estimado:PONTOS.filter(p=>p.capEst).length,
      categorias:Object.keys(c).length,por_categoria:c,missoes:CH.reduce((a,x)=>a+x.m.split('|').length,0),
      passos_guia:IS.length,requisitos_checklist:35}})()""")

out = {"data": time.strftime("%Y-%m-%d %H:%M"), "peso": peso()}
with sync_playwright() as p:
    b = p.chromium.launch()
    for W in (360, 390, 1280):
        pg = b.new_page(viewport={"width": W, "height": 800})
        pg.route("**/*", lambda r: r.continue_() if r.request.url.startswith("file:") else r.abort())
        out[f"{W}px"] = medir(pg, W)
        if W == 390: out["conteudo"] = conteudo(pg)
        pg.close()
    b.close()
(ROOT / "tests" / "metrics.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))
print(json.dumps(out, indent=1, ensure_ascii=False))

"""Leitor de save (Etapa 1): detecção, prévia e erros, com saves sintéticos do repo.
Se existir o save de teste do Diego em SAVE_REAL (fora do repo), confere a prévia: história 39,6% e missão 35.
Também garante que ler o save não faz NENHUMA requisição de rede."""
import pathlib,sys,os,json
from playwright.sync_api import sync_playwright
RAIZ=pathlib.Path(__file__).resolve().parent.parent;F=RAIZ/"tests/fixtures/saves"
REAL=os.environ.get("SAVE_REAL","")
falhas=[]
def ok(c,n):print(("OK  " if c else "FALHOU ")+n);c or falhas.append(n)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={"width":360,"height":780});pg.add_init_script("localStorage.setItem('r100_save','1')")
    rede=[]
    pg.route("**/*",lambda r:r.continue_() if r.request.url.startswith("file:") else r.abort())
    pg.goto((RAIZ/"index.html").as_uri());pg.wait_for_timeout(1500)
    pg.evaluate("()=>{document.getElementById('onb')?.classList.remove('on');document.querySelector('#side nav button[data-v=\"save\"]').click()}");pg.wait_for_timeout(300)
    pg.on("request",lambda r:(not r.url.startswith("file:") and not r.url.startswith("blob:") and not r.url.startswith("data:")) and rede.append(r.url))
    def abre(arq):
        pg.set_input_files("#svIn",str(arq));pg.wait_for_function("()=>!/Lendo/.test(document.getElementById('svOut').textContent)",timeout=15000);return pg.inner_text("#svOut")
    antes=pg.evaluate("()=>localStorage.getItem('gta6r2')")
    t=abre(F/"sintetico_perfil.zip");ok("2 saves" in t and "Save de teste A" in t and "12,5%" in t and "índice de missão: 7" in t and "20%" in t,"ZIP de perfil: lista os 2 slots com título, % e missão")
    ok("Xbox" in t,"ZIP de perfil: plataforma Xbox/PC detectada pela pasta 7952987a")
    t=abre(F/"sintetico_asav.bin");ok("1 save" in t and "12,5%" in t,"ASAV avulso: prévia pelo cabeçalho (sem depender da extensão)")
    t=abre(F/"sintetico_truncado.bin");ok("cortado" in t or "incompleto" in t,"arquivo truncado: erro específico")
    t=abre(F/"sintetico_versao9.bin");ok("versão 9" in t,"versão desconhecida: erro específico")
    t=abre(F/"sintetico_desconhecido.bin");ok("Não reconheci" in t,"formato desconhecido: erro específico")
    t=abre(F/"sdimg_teste");ok("PS5" in t and "sdimg" in t,"sdimg do PS5: recusa explicada")
    t=abre(F/"chives.dat");ok("perfil" in t,"chives.dat: recusa explicada")
    t=abre(F/"sintetico.jsav");ok("12,5%" in t and "20%" in t and "7/39" in t and "10/50" in t and "50/200" in t and "4/4" in t and "só lê e mostra" in t,"JSAV sintético: relatório com geral, história e linhas")
    # Etapa 4: aplicar por união, com prévia, confirmação, backup e desfazer
    pg.evaluate("()=>{S.r=S.r||{};S.r.stick=15;S.r.gang=1;save()}");manual=pg.evaluate("()=>JSON.stringify(S.r)")
    t=abre(F/"sintetico.jsav");pg.click("#svPrev");pv=pg.inner_text("#svAp")
    ok("Operações de gangue: 1 → 7" in pv and "Stick ups" not in pv and "Veículos (base): 0 → 50" in pv,"prévia mostra só o que sobe (manual maior fica)")
    ok(pg.evaluate("()=>!(S.save&&S.save.r&&Object.keys(S.save.r).length)"),"nada muda antes de confirmar")
    pg.click("#svSim");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>S.save.r.gang===7&&S.save.r.veh===50&&S.save.r.stick===undefined"),"confirmar grava o contador do save")
    ok(pg.evaluate("()=>JSON.stringify(S.r)")==manual,"marcações manuais intactas (união, sem subtração)")
    ok(pg.evaluate("()=>!!localStorage.getItem('r100bkAntesSave')"),"cópia de segurança guardada antes de aplicar")
    ok(pg.evaluate("()=>val(REQ.flatMap(g=>g[1]).find(r=>r[0]==='gang'))")==7,"Checklist passa a contar 7 em gangues")
    pg.click("#svDesf");pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>Object.keys(S.save.r).length===0&&JSON.stringify(S.r)==="+repr(manual)),"desfazer volta exatamente ao que era")
    pg.evaluate("()=>{S.r={};delete S.save;save()}");antes=pg.evaluate("()=>localStorage.getItem('gta6r2')")
    t=abre(F/"sintetico_jsav_nao_inteiro.jsav");ok("não fecha num número inteiro" in t and "Checklist de 100%" not in t,"linha que não fecha em inteiro: para e não mostra nada")
    t=abre(F/"sintetico_jsav_v9.jsav");ok("versão 9" in t,"JSAV de versão desconhecida: erro específico")
    t=abre(F/"sintetico_jsav_formato_novo.jsav");ok("formato das estatísticas mudou" in t,"JSAV com formato diferente: para e explica, sem chute")
    JS=os.environ.get("SAVE_JSAV","")
    if JS and os.path.exists(JS):
        t=abre(pathlib.Path(JS))
        for v in ["26,37%","39,6%","5/39","6/50","1/34","3/15","10/30","4/70","1/30","3/300","6/70","119/200","23/50","13/100","1/100","2/33","2/4"]:ok(v in t,f"JSAV real do Diego: {v} bate com o estudo")
    if REAL and os.path.exists(REAL):
        t=abre(pathlib.Path(REAL));ok("39,6%" in t and "índice de missão: 35" in t,"save real do Diego: história 39,6% e missão 35")
        ok("30,7%" in t and "índice de missão: 26" in t,"save real do Diego: save mais antigo 30,7% e missão 26")
    pg.click("#svUsar") if pg.locator("#svUsar").count() else None
    ok(not rede,f"nenhuma requisição de rede ao ler saves {rede[:3]}")
    ok(pg.evaluate("()=>localStorage.getItem('gta6r2')")==antes,"progresso não foi alterado pela leitura")
    ok(pg.evaluate("()=>document.documentElement.scrollWidth<=360"),"sem rolagem horizontal em 360px")
    b.close()
if falhas:print("FALHOU:",falhas);sys.exit(1)
print("OK")

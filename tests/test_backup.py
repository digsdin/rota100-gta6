"""Teste de importação de backup (exportar/importar progresso).

Duas camadas:
1. Unitário (sempre roda, só precisa de Node): extrai a função `validar` real
   de config.js e testa arquivo válido e inválidos (JSON quebrado, formato
   errado, versão nova, dados faltando/corrompidos, campo desconhecido).
2. Ponta a ponta (se o Playwright estiver instalado): abre o app, importa um
   backup válido pela tela de Configurações, confere o diálogo de resumo,
   confirma e verifica que o progresso foi restaurado; depois importa um
   arquivo inválido e confere o erro claro sem alterar o progresso.
"""
import json, pathlib, re, shutil, subprocess, sys, tempfile

RAIZ = pathlib.Path(__file__).resolve().parent.parent
falhas = []

def ok(cond, nome):
    print(("OK  " if cond else "FALHOU ") + nome)
    if not cond:
        falhas.append(nome)

# ---------- 1. unitário: validar() real do config.js, via Node ----------
cfg = (RAIZ / "config.js").read_text(encoding="utf-8")
m = re.search(r"function validar\(txt\)\{.*?\n return\[null,j\]\}", cfg, re.S)
ok(bool(m), "validar() encontrada em config.js")
ok("window.R100Backup" in cfg, "config.js expõe R100Backup para teste")

valido = {
    "formato": "rota100-backup", "versao": 1,
    "exportado_em": "2026-12-13T22:00:00.000Z", "app": "Rota 100% · GTA VI",
    "pct": "12%",
    "dados": {
        "gta6r2": json.dumps({"cap": 2, "c": {"fl1": True}, "t": {}, "m": {}}),
        "gta6found": json.dumps({"fl1": True}),
        "gta6custom": json.dumps({"notas": {}}),
    },
}
casos = [
    ("válido aceito", json.dumps(valido), True),
    ("JSON quebrado recusado", "{isto não é json", False),
    ("formato errado recusado", json.dumps({"formato": "outro", "versao": 1, "dados": {}}), False),
    ("versão mais nova recusada", json.dumps({**valido, "versao": 99}), False),
    ("sem dados recusado", json.dumps({"formato": "rota100-backup", "versao": 1}), False),
    ("sem progresso principal recusado",
     json.dumps({"formato": "rota100-backup", "versao": 1, "dados": {}}), False),
    ("progresso corrompido recusado",
     json.dumps({**valido, "dados": {"gta6r2": "{quebrado"}}), False),
    ("campo desconhecido recusado",
     json.dumps({**valido, "dados": {**valido["dados"], "hack": "x"}}), False),
    ("campo com tipo errado recusado",
     json.dumps({**valido, "dados": {"gta6r2": 123}}), False),
    ("achados corrompidos recusados",
     json.dumps({**valido, "dados": {**valido["dados"], "gta6found": "{x"}}), False),
]

node = shutil.which("node")
if m and node:
    js = """
const KEYS=["gta6r2","gta6found","gta6custom"],FMT="rota100-backup",VER=1;
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
%s
const casos=JSON.parse(process.argv[1]);
console.log(JSON.stringify(casos.map(c=>{const [erro]=validar(c);return erro===null})));
""" % m.group(0)
    r = subprocess.run([node, "-e", js, json.dumps([c[1] for c in casos])],
                       capture_output=True, text=True)
    if r.returncode != 0:
        ok(False, f"Node executou validar(): {r.stderr.strip()[:300]}")
    else:
        resultados = json.loads(r.stdout.strip())
        for (nome, _txt, esperado), obtido in zip(casos, resultados):
            ok(obtido == esperado, nome)
elif not node:
    print("AVISO: Node não encontrado; camada unitária pulada.")

# ---------- 2. ponta a ponta com Playwright (quando disponível) ----------
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print("AVISO: Playwright não instalado; camada ponta a ponta pulada "
          "(roda no CI).")
    sync_playwright = None

if sync_playwright:
    with tempfile.TemporaryDirectory() as td:
        arq_ok = pathlib.Path(td) / "backup-valido.json"
        arq_ok.write_text(json.dumps(valido))
        arq_ruim = pathlib.Path(td) / "backup-invalido.json"
        arq_ruim.write_text("{isto não é um backup")
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page(viewport={"width": 390, "height": 900})
            pg.route("**/*", lambda r: r.continue_()
                     if r.request.url.startswith("file:") else r.abort())
            pg.goto((RAIZ / "index.html").as_uri())
            pg.wait_for_timeout(800)
            pg.evaluate("S.onbDone=1;document.getElementById('onb').classList.remove('on')")
            pg.evaluate("localStorage.setItem('gta6r2', JSON.stringify({cap:1,c:{},t:{},m:{}}))")
            pg.evaluate("document.querySelector('#side nav button[data-v=\"config\"]').click()")
            pg.wait_for_timeout(200)
            # inválido primeiro: erro claro, progresso intacto
            pg.set_input_files("#cfImp", str(arq_ruim))
            pg.wait_for_timeout(400)
            msg = pg.evaluate("document.getElementById('cfMsg').textContent")
            ok("Nada foi alterado" in msg, f"inválido mostra erro claro ({msg.strip()[:80]})")
            ok(pg.evaluate("JSON.parse(localStorage.getItem('gta6r2')).cap") == 1,
               "inválido não altera o progresso")
            # válido: diálogo de resumo, confirmar, progresso restaurado
            pg.set_input_files("#cfImp", str(arq_ok))
            pg.wait_for_timeout(400)
            dlg = pg.evaluate("document.getElementById('cfDlg').textContent")
            ok("Restaurar backup?" in dlg and "No backup" in dlg,
               "válido abre diálogo comparando Agora/No backup")
            with pg.expect_navigation():
                pg.click("#cfDlg [data-ok='1']")
            pg.wait_for_timeout(800)
            ok(pg.evaluate("JSON.parse(localStorage.getItem('gta6r2')).cap") == 2,
               "válido restaura o progresso (capítulo 2)")
            ok(pg.evaluate("!!JSON.parse(localStorage.getItem('gta6r2')).c.fl1"),
               "válido restaura itens marcados")
            b.close()

if falhas:
    print("FALHOU:\n- " + "\n- ".join(falhas)); sys.exit(1)
print("OK")

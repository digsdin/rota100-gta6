"""Com a chave `save` desligada (flags.js), nada na interface leva à importação de save:
nem menu, nem tela, nem novidades, nem texto. O progresso marcado pelo save continua no aparelho."""
import json, pathlib, sys
from playwright.sync_api import sync_playwright

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PROIBIDO = ["analisar meu save", "importar save", "importação de save", "jsav", "asav", "seu save", "do save"]

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 390, "height": 844})
    # usuário que já tinha marcado progresso pelo save
    pg.add_init_script("""localStorage.setItem('gta6r2', JSON.stringify({onbDone:1, save:{r:{x:3}, hist:[{em:Date.now()}]}}))""")
    pg.goto((RAIZ / "index.html").as_uri()); pg.wait_for_timeout(1800)
    falhas = []
    if pg.locator('#side nav button[data-v="save"]').count():
        falhas.append("botão do save no menu")
    if pg.locator("section#save").count():
        falhas.append("tela do save existe")
    pg.evaluate("location.hash='#save'"); pg.wait_for_timeout(300)
    if pg.evaluate("!!document.querySelector('section#save.on')"):
        falhas.append("#save abre a tela")
    # todo o texto de todas as telas (inclusive as escondidas) e o menu
    textos = pg.evaluate("""()=>{const out=[];document.querySelectorAll('#side nav button[data-v]').forEach(btn=>{try{btn.click()}catch(e){}out.push(document.querySelector('main').textContent)});
      out.push(document.querySelector('#side').textContent);return out.join('\\n').toLowerCase()}""")
    for t in PROIBIDO:
        if t in textos:
            i = textos.index(t); falhas.append(f"texto '{t}': …{textos[max(0,i-60):i+40]}…")
    dados = json.loads(pg.evaluate("localStorage.getItem('gta6r2')"))
    if not (dados.get("save") or {}).get("r"):
        falhas.append("progresso do save sumiu")
    b.close()
if falhas:
    sys.exit("test_save_oculto: " + " | ".join(falhas))
print("test_save_oculto: OK")

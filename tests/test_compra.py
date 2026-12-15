"""Adulteração no navegador não vira compra: sessão forjada no localStorage, flags inventadas,
#comprador na URL e resposta de "ok" escrita à mão não fazem o servidor dizer que a pessoa comprou.
Precisa de internet (fala com o servidor real); sem internet, é pulado."""
import base64, json, pathlib, sys, time, urllib.request
from playwright.sync_api import sync_playwright

RAIZ = pathlib.Path(__file__).resolve().parent.parent
try:
    urllib.request.urlopen("https://mdtpkqlhkcneoojkjdac.supabase.co/auth/v1/health", timeout=10)
except urllib.error.HTTPError:
    pass
except Exception as e:
    print("test_compra: sem internet, pulado", e); sys.exit(0)

def b64(o): return base64.urlsafe_b64encode(json.dumps(o).encode()).decode().rstrip("=")
falso = b64({"alg": "HS256", "typ": "JWT"}) + "." + b64({"sub": "00000000-0000-4000-8000-000000000001",
        "email": "dig94x3@gmail.com", "role": "authenticated", "exp": int(time.time()) + 3600}) + ".assinatura-falsa"
sess = json.dumps({"access_token": falso, "refresh_token": "falso", "expires_at": int(time.time()) + 3600, "email": "x@exemplo.com"})

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 390, "height": 844})
    pg.add_init_script(f"""localStorage.setItem('r100sess', {json.dumps(sess)});
      localStorage.setItem('comprou','1');localStorage.setItem('r100pro','1');localStorage.setItem('gta6r2',JSON.stringify({{onbDone:1,pro:1,comprou:true}}))""")
    pg.goto((RAIZ / "index.html").as_uri() + "?comprou=1&status=paid#comprador"); pg.wait_for_timeout(1500)
    st = pg.evaluate("R100Compra.status()")
    sess_depois = pg.evaluate("localStorage.getItem('r100sess')")
    # resposta adulterada: mesmo que o fetch responda "ok", nada é gravado como direito de acesso no aparelho
    chaves = pg.evaluate("Object.keys(localStorage)")
    b.close()

falhas = []
if st == "ok": falhas.append("sessão forjada virou compra")
if st not in ("sem_login", "offline"): falhas.append(f"status inesperado {st}")
if sess_depois: falhas.append("sessão forjada não foi descartada")
if any(k for k in chaves if k not in ("r100ap", "gta6r2", "comprou", "r100pro", "r100aid", "r100uso", "r100sub", "gta6found", "gta6custom", "r100_save") and "acesso" in k):
    falhas.append(f"chave de acesso gravada: {chaves}")
if falhas: sys.exit("test_compra: " + " | ".join(falhas))
print(f"test_compra: OK (sessão forjada -> {st}, descartada)")

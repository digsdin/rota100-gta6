"""Testes do webhook de vendas publicado (Supabase Edge Function cakto-webhook).

Prova, contra o servidor real, que requisições forjadas não liberam nada:
sem assinatura, assinatura chutada, timestamp velho, corpo que não é UTF-8, método errado
e corpo gigante. Não precisa de segredo nenhum (e não deve ter: o segredo vive só no Vault).
A lógica completa (liberar, duplicado, reembolso, chargeback/MED, desistência) é provada em
supabase/tests/vendas_webhook.sql.
Sem internet, o teste é pulado (não falha).
"""
import hashlib, hmac, json, sys, time, urllib.request, urllib.error

URL = "https://mdtpkqlhkcneoojkjdac.supabase.co/functions/v1/cakto-webhook"
PROD = "73062db7-57a3-4714-b863-3378cc7be03c"


def post(body: bytes, headers=None, method="POST"):
    req = urllib.request.Request(URL, data=body if method == "POST" else None, method=method,
                                 headers={"Content-Type": "application/json", "User-Agent": "r100-teste", **(headers or {})})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, r.read().decode()
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()
    except (TimeoutError, urllib.error.URLError, ConnectionError) as e:
        return 0, f"sem resposta ({type(e).__name__})"


def main():
    corpo = json.dumps({"event": "purchase_approved", "data": {
        "id": "99999999-2222-4333-8444-555555555555", "status": "paid",
        "product": {"id": PROD}, "customer": {"email": "forjado@exemplo.com"}}}).encode()
    ts = str(int(time.time()))
    chute = "v1=" + hmac.new(b"chute", ts.encode() + b"." + corpo, hashlib.sha256).hexdigest()
    casos = [
        ("sem assinatura", post(corpo), 401),
        ("assinatura chutada", post(corpo, {"X-Cakto-Timestamp": ts, "X-Cakto-Signature": chute}), 401),
        ("só o campo secret no corpo", post(json.dumps({"secret": "chute", **json.loads(corpo)}).encode(),
                                            {"X-Cakto-Timestamp": ts, "X-Cakto-Signature": "v1=00"}), 401),
        ("timestamp velho", post(corpo, {"X-Cakto-Timestamp": str(int(time.time()) - 3600), "X-Cakto-Signature": chute}), 401),
        ("corpo não UTF-8", post(b"\xff\xfe\x00", {"X-Cakto-Timestamp": ts, "X-Cakto-Signature": chute}), 400),
        ("GET", post(b"", method="GET"), 405),
        ("corpo gigante", post(b"{" + b" " * (300 * 1024) + b"}", {"X-Cakto-Timestamp": ts, "X-Cakto-Signature": chute}), 413),
    ]
    falhas = 0
    for nome, (st, txt), esperado in casos:
        ok = (st == esperado or (esperado == 413 and st == 0)) and "assinatura" not in txt and "timestamp" not in txt
        print(("OK " if ok else "FALHOU ") + f"{nome}: {st} {txt[:60]}")
        falhas += not ok
    if falhas:
        sys.exit(f"{falhas} caso(s) falharam")
    print(f"test_vendas: {len(casos)} casos OK")


if __name__ == "__main__":
    try:
        urllib.request.urlopen("https://mdtpkqlhkcneoojkjdac.supabase.co", timeout=10)
    except urllib.error.HTTPError:
        pass
    except Exception as e:
        print("test_vendas: sem internet, pulado", e)
        sys.exit(0)
    main()

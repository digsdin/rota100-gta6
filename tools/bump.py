"""Sobe a versão de cache quando um arquivo de dados gerado muda de verdade:
incrementa o ?v= do arquivo em index.html e no SHELL do sw.js e sobe o const V do
service worker, para o banner de atualização aparecer e ninguém ficar com dado velho.
Uso interno: from bump import gravar; gravar(caminho, conteudo) -> True se mudou."""
import pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent

def gravar(caminho, conteudo):
    p = R / caminho
    if p.exists() and p.read_text() == conteudo:
        return False
    p.write_text(conteudo)
    rel = caminho.replace("\\", "/")
    for arq in ("index.html", "sw.js", "mapa-camadas.js"):
        f = R / arq
        s = f.read_text()
        s2 = re.sub(re.escape(rel) + r"\?v=(\d+)",
                    lambda m: f"{rel}?v={int(m.group(1)) + 1}", s)
        if arq == "sw.js":
            s2 = re.sub(r'const V="r100-v(\d+)"',
                        lambda m: f'const V="r100-v{int(m.group(1)) + 1}"', s2, count=1)
        if s2 != s:
            f.write_text(s2)
    print(f"{rel} mudou: ?v= e service worker incrementados (banner de atualização)")
    return True

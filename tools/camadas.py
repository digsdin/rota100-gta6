"""Gera as camadas do mapa a partir do Open GTA 6 Map (dados CC BY 4.0) e as fotos otimizadas.
- dados/camadas.js: 7 camadas que contam no % (meteoritos, pacotes, SCOOP, saltos, arte de rua, cofres, lojas)
- dados/camadas-extra.js: loot, eventos e veículos (só no mapa, desligados; carregam quando ligados)
- fotos/ogm/<id>.webp: print do jogo (© Rockstar Games) publicado no Open GTA 6 Map, reduzido para celular
Itens da fonte já casados com um item nosso não viram ponto novo (sem contar duas vezes).
Uso: python tools/camadas.py /caminho/clone/gta6"""
import json,sys,pathlib,math
sys.path.insert(0,str(pathlib.Path(__file__).parent))
from bump import gravar
from collections import Counter
from PIL import Image
R=pathlib.Path(__file__).resolve().parent.parent;F=pathlib.Path(sys.argv[1]);D=F/"public/data"
L=json.loads((D/"locations.json").read_text());C=json.loads((R/"tools/casamento.json").read_text());T=C["transformacao"];I=C["itens"]
usados={v["ogm_id"] for v in I.values() if v.get("ogm_id") and v["status"]=="exato"}
B=json.loads((R/"tools/bairros.json").read_text())  # {nome:[x,y,cap]}
K={"meteorite":"mt","package":"pk","scoop":"sc","stunt":"sj","streetart":"sa","safe":"sf","shop":"lj"};X={"loot":"lt","event":"ev","vehicle":"vh"}
conv=lambda l:(round(T["ax"]*l["x"]+T["bx"],1),round(T["ay"]*l["y"]+T["by"],1))
def perto(x,y):
    n,v=min(B.items(),key=lambda kv:(kv[1][0]-x)**2+(kv[1][1]-y)**2);return n,v[2]
FOT=R/"fotos/ogm";FOT.mkdir(parents=True,exist_ok=True);feitas=set()
def foto(shot,nome):
    if not shot:return 0
    src=F/"public"/shot;dst=FOT/(nome+".webp")
    if not src.exists():return 0
    if not dst.exists():
        im=Image.open(src).convert("RGB");w=480;im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS);im.save(dst,"WEBP",quality=58,method=4)
    feitas.add(dst.name);return 1
def gera(mapa,arq,com_foto):
    out=[]
    for l in L:
        c=mapa.get(l["kind"])
        if not c or l["id"] in usados:continue
        x,y=conv(l)
        if not(0<=x<=1000 and 0<=y<=1000):continue
        b,cap=perto(x,y);pid="o_"+l["id"]
        f=foto(l.get("screenshot"),pid) if com_foto else 0
        out.append([pid,c,l.get("name") or "",x,y,cap,b,(l.get("description") or "")[:160],f])
    gravar(arq,"/* Gerado por tools/camadas.py — Open GTA 6 Map (fbritoferreira), CC BY 4.0: posições convertidas para o nosso mapa; capítulo = capítulo do bairro mais próximo. */\nwindow.CAMADAS"+("_EXTRA" if "extra" in arq else "")+"="+json.dumps(out,ensure_ascii=False,separators=(",",":"))+";\n")
    return out
a=gera(K,"dados/camadas.js",True);b=gera(X,"dados/camadas-extra.js",False)
import unicodedata,re as _re
nz=lambda t:_re.sub(r"[^a-z0-9]+"," ",unicodedata.normalize("NFD",t.lower()).encode("ascii","ignore").decode()).strip()
sp=Counter(nz(x[2]) for x in b if x[1]=="vh")
with open(R/"dados/camadas.js","a") as fh:fh.write("window.SPAWNS="+json.dumps(dict(sp),separators=(",",":"))+";\n")
# fotos dos itens nossos casados como exatos
ix={l["id"]:l for l in L};n=0
for k,v in I.items():
    if v["status"]=="exato":n+=foto(ix.get(v["ogm_id"],{}).get("screenshot"),k)
for f in FOT.iterdir():
    if f.name not in feitas:f.unlink()
gravar("dados/fotos-ogm.js","/* Itens com foto do Open GTA 6 Map em fotos/ogm/<id>.webp (print do jogo © Rockstar Games). Gerado por tools/camadas.py */\nwindow.FOTOS_OGM="+json.dumps(sorted(x[:-5] for x in feitas),separators=(",",":"))+";\n")
print("camadas",len(a),Counter(x[1] for x in a),"extra",len(b),"fotos",len(feitas),"(itens nossos",n,")")

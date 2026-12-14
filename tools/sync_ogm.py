"""Sincronização com o Open GTA 6 Map (CC BY 4.0): baixa locations/places/categories, compara com o que usamos
(tools/casamento.json + dados/posicoes.js) e escreve tools/diff-ogm.md para revisão humana.
Nada é aplicado sem --aplicar. Mesmo com --aplicar: nunca mexe em posição ajustada por nós/verificada (fonte != opengta6map)
nem em item aceito na revisão manual (tools/revisao.json); só atualiza coordenada de casamento EXATO que se moveu na fonte.
Uso: python tools/sync_ogm.py [--fonte DIR_DO_CLONE] [--aplicar]"""
import json,sys,pathlib,subprocess,tempfile,datetime
R=pathlib.Path(__file__).resolve().parent.parent
args=sys.argv[1:];aplicar="--aplicar" in args
fonte=pathlib.Path(args[args.index("--fonte")+1]) if "--fonte" in args else None
if not fonte:
    fonte=pathlib.Path(tempfile.mkdtemp())/"gta6"
    subprocess.run(["git","clone","-q","--depth","1","--filter=blob:none","--sparse","https://github.com/fbritoferreira/gta6",str(fonte)],check=True)
    subprocess.run(["git","-C",str(fonte),"sparse-checkout","set","public/data"],check=True)
D=fonte/"public/data";L={l["id"]:l for l in json.loads((D/"locations.json").read_text())}
places=json.loads((D/"places.json").read_text()) if (D/"places.json").exists() else []
cats=json.loads((D/"categories.json").read_text()) if (D/"categories.json").exists() else []
C=json.loads((R/"tools/casamento.json").read_text());I=C["itens"];T=C["transformacao"]
REV=json.loads((R/"tools/revisao.json").read_text()) if (R/"tools/revisao.json").exists() else {}
usados={k:v for k,v in I.items() if v.get("ogm_id")}
conv=lambda l:(T["ax"]*l["x"]+T["bx"],T["ay"]*l["y"]+T["by"])
movidos,removidos=[],[]
for k,v in usados.items():
    l=L.get(v["ogm_id"])
    if not l:removidos.append((k,v));continue
    d=((l["x"]-v["x_ogm"])**2+(l["y"]-v["y_ogm"])**2)**.5
    if d>0.5:movidos.append((k,v,l,d))
ids_usados={v["ogm_id"] for v in usados.values()}|{a["id"] for v in I.values() for a in v.get("alternativas",[])}
novos=[l for i,l in L.items() if i not in ids_usados]
from collections import Counter
nk=Counter(l.get("kind") for l in novos)
md=[f"# Diff Open GTA 6 Map × Rota 100% — {datetime.date.today()}",f"Fonte: {len(L)} locais, {len(places)} lugares, {len(cats)} categorias.",
 f"\n## Movidos na fonte ({len(movidos)})","Itens nossos casados cujo ponto mudou de lugar na fonte (> 0,5 unidade OGM)."]
for k,v,l,d in sorted(movidos,key=lambda x:-x[3])[:200]:
    md.append(f"- `{k}` {v['nome']} ({v['status']}) → `{l['id']}` moveu {d:.1f}"+(" · **protegido (revisão manual)**" if k in REV else ""))
md+=[f"\n## Removidos na fonte ({len(removidos)})","Casamentos cujo ponto não existe mais na fonte: viram revisão, não somem sozinhos."]
md+=[f"- `{k}` {v['nome']} ({v['status']}) → `{v['ogm_id']}`" for k,v in removidos[:200]]
md+=[f"\n## Novos na fonte, sem item nosso ({len(novos)})","Por tipo (candidatos a camadas opcionais, ver etapa 8):"]+[f"- {k}: {n}" for k,n in nk.most_common()]
(R/"tools/diff-ogm.md").write_text("\n".join(md)+"\n")
print(f"movidos {len(movidos)} · removidos {len(removidos)} · novos {len(novos)} → tools/diff-ogm.md")
if aplicar:
    n=0
    for k,v,l,d in movidos:
        if k in REV or v["status"]!="exato":continue
        v["x_ogm"],v["y_ogm"]=l["x"],l["y"];v["x_app"],v["y_app"]=[round(c,1) for c in conv(l)];n+=1
    (R/"tools/casamento.json").write_text(json.dumps(C,ensure_ascii=False));print(f"aplicado em {n} exatos; rode python tools/posicoes.py")

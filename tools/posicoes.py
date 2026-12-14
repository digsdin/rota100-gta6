"""Gera dados/posicoes.js a partir de tools/casamento.json (casamento com o Open GTA 6 Map, CC BY 4.0).
Só entra como "exata" o que tem casamento exato e único E foi aprovado na conferência (fora de SEGURAR).
tools/revisao.json (saída da ferramenta de revisão) acrescenta provável/ambíguo aceitos por uma pessoa.
Uso: python tools/posicoes.py"""
import json,pathlib,sys
sys.path.insert(0,str(pathlib.Path(__file__).parent))
from bump import gravar
R=pathlib.Path(__file__).resolve().parent.parent
C=json.loads((R/"tools/casamento.json").read_text())["itens"]
SEGURAR={"t64"}  # conferência visual: 12 unidades mar adentro, aguarda revisão humana
REV=json.loads((R/"tools/revisao.json").read_text()) if (R/"tools/revisao.json").exists() else {}
out={}
for k,v in C.items():
    if v["status"]=="exato" and k not in SEGURAR:
        out[k]=[round(v["x_app"],1),round(v["y_app"],1),"opengta6map","exata",v["ogm_id"]]
vistos={}
for k,d in REV.items():  # {"id":{"ogm_id":..,"x_app":..,"y_app":..,"decisao":"aceito"|"recusado"|"bairro"}}
    if d.get("decisao")=="aceito":
        x,y=d.get("x_app"),d.get("y_app")
        if k in SEGURAR or not(isinstance(x,(int,float)) and isinstance(y,(int,float)) and 0<=x<=1000 and 0<=y<=1000):
            print("revisão ignorada (inválida/segurada):",k);continue
        if d.get("ogm_id") in vistos:print("revisão duplicada ignorada:",k,"mesmo candidato de",vistos[d["ogm_id"]]);continue
        vistos[d.get("ogm_id")]=k
    if d.get("decisao")=="aceito":out[k]=[round(d["x_app"],1),round(d["y_app"],1),"opengta6map","exata" if d.get("conferido_foto") else "provavel",d["ogm_id"]]
    elif k in out and d.get("decisao") in("recusado","bairro"):out.pop(k)
js=("/* Posições por item: [x, y, fonte, confiança, id na fonte]. Gerado por tools/posicoes.py — não edite à mão.\n"
    "   Fonte opengta6map = Open GTA 6 Map (fbritoferreira), CC BY 4.0, coordenadas convertidas para o nosso mapa. */\n"
    "window.POSICOES="+json.dumps(out,separators=(",",":"))+";\n"
    """(()=>{const P=window.PONTOS||[],Q=window.POSICOES;P.forEach(p=>{const q=Q[p.id];
 if(q){p.x=q[0];p.y=q[1];p.pf=q[2];p.pc=q[3]==="exata"?"exata":"aproximada";p.pfid=q[4];return}
 if(p.aj){p.pf="voce";p.pc="aproximada";return}
 if(p.ex){p.pf="gtadb";p.pc="aproximada";return}
 if(p.x!=null){p.pf="bairro";p.pc="regiao"}});
 const R=window.R100;if(R)R.selo=p=>p.pc==="exata"?["exata","✅ Posição exata"]:p.pc==="aproximada"?["aprox","🟠 Posição aproximada"]:p.pc==="regiao"?["regiao","🟡 Região aproximada"]:null})();\n""")
gravar("dados/posicoes.js",js);print("exatas",sum(1 for v in out.values() if v[3]=="exata"),"prováveis",sum(1 for v in out.values() if v[3]!="exata"))

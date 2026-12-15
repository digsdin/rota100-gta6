"""Gera saves SINTÉTICOS (inventados, sem dado de jogador) no formato de cabeçalho observado, para os testes do leitor.
Nunca coloque save real de usuário no repositório."""
import struct,io,zipfile,pathlib
D=pathlib.Path(__file__).parent/"saves";D.mkdir(exist_ok=True)
def asav(titulo,slot,pct,missao,ts,tipo=1,ver=2,payload=4096):
    h=bytearray(0x180);h[0:4]=b"ASAV";struct.pack_into("<IIIIIIIII",h,4,ver,tipo,3,0x180,0x170,payload,payload*3,ts,0)
    t=titulo.encode("utf-16le");h[0x28:0x28+len(t)]=t;s=slot.encode();h[0x128:0x128+len(s)]=s
    h[0x155]=missao;struct.pack_into("<f",h,0x158,pct);struct.pack_into("<I",h,0x15c,int(slot[-2:]));
    b=bytes(h)+bytes((i*7)%256 for i in range(payload));b=bytearray(b);struct.pack_into("<I",b,0x168,len(b));return bytes(b)
def h1(blob):
    x=bytearray(296);struct.pack_into("<II",x,0,6,len(blob));return bytes(x)
def manifest(n):
    out=b""
    for s in (n,n,"Save Game Data","Save Game Header"):out+=struct.pack("<I",len(s))+s.encode()
    return out
a=asav("Save de teste A","SARC0001",12.5,7,1790000000);b=asav("(Salvamento automático) Teste B","SARC0015",20.0,11,1790100000)
(D/"sintetico_asav.bin").write_bytes(a)
z=io.BytesIO()
with zipfile.ZipFile(z,"w",zipfile.ZIP_DEFLATED) as Z:
    base="0009000000000099/00000000-0000-0000-0000-00007952987a/"
    for nome,blob in (("SARC0001~aaaa",a),("SARC0015~bbbb",b)):
        Z.writestr(base+nome+"/v1/0",blob);Z.writestr(base+nome+"/v1/1",h1(blob));Z.writestr(base+nome+"/v1/manifest",manifest(nome.split("~")[0]));Z.writestr(base+nome+"/v1/blobs",struct.pack("<I",2))
(D/"sintetico_perfil.zip").write_bytes(z.getvalue())
(D/"sintetico_truncado.bin").write_bytes(a[:3000])
(D/"sintetico_versao9.bin").write_bytes(asav("x","SARC0001",1,1,1790000000,ver=9))
(D/"sintetico_desconhecido.bin").write_bytes(b"OLA MUNDO, ISTO NAO E UM SAVE"*10)
(D/"sdimg_teste").write_bytes(b"\0"*64)
(D/"chives.dat").write_bytes(b"\0"*64)
print("ok")

# JSAV sintético: mesma estrutura observada, valores inventados (nenhum dado de jogador)
import json as _j
def jsav(valores):
    n=2966;G=[0]*n;V=[0.0]*n
    grupo=[2588,1330,1934,2146,2528,972,1421,2058,1190,2922,988,272,1074,410,2524,1615,1503]+[200,745,865,933,1071,1087,1303,1339,1397,1434,1562,1610,1675,2136,2194,2207,2715,2778,2851]
    for i in grupo:G[i]=103
    for i,v in valores.items():V[i]=v
    st={"$0x7a47cb05":{"$0x0635cbd9":{"$0x0d49085d":{"$0x92f37a48":{"$content":"int_array","$data":G},"$0x450ce2f0":{"$content":"float_array","$data":V}}}}}
    blocos=[(0x11111111,_j.dumps({"$0x7a47cb05":{"$0x11111111":{}}}).encode()),(0x0635cbd9,_j.dumps(st).encode())]
    cab=b"JSAV"+struct.pack("<3I",3,1,1);off=16+20*len(blocos);idx=b"";dados=b""
    for h,d in blocos:idx+=struct.pack("<5I",h,1,0,off+len(dados),len(d));dados+=d+b"\0\0\0"
    return cab+idx+dados
(D/"sintetico.jsav").write_bytes(jsav({2588:12.5,1330:20.0,1934:100*7/39,2146:20.0,272:25.0,1503:100.0}))
(D/"sintetico_jsav_v9.jsav").write_bytes(b"JSAV"+struct.pack("<3I",9,0,0))
j=bytearray(jsav({}));(D/"sintetico_jsav_formato_novo.jsav").write_bytes(bytes(j).replace(b"103",b"104"))
(D/"sintetico_jsav_nao_inteiro.jsav").write_bytes(jsav({2588:10.0,1330:10.0,1934:13.0}))  # 13% de 39 não é inteiro

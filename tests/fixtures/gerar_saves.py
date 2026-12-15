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

/* Analisar meu save — SOMENTE LEITURA, 100% no aparelho.
   Etapa 1: detecção pelo conteúdo e prévia pelo cabeçalho. Nada é enviado, nada é guardado do arquivo.
   Implementação própria (clean-room) a partir dos bytes observados em saves de teste:
   ASAV v2: 'ASAV' | u32 versão | u32 tipo (1 história, 2 config, 3 jogador) | u32 modo | u32 início dos dados |
            u32 0x170 | u32 tamanho A | u32 tamanho B | u32 data (unix) | u32 0 | título UTF-16 (0x28..0x128) |
            nome do slot ASCII (0x128..0x148) | 0x155 u8 índice de missão | 0x158 f32 % da história |
            0x15c u32 número do slot | 0x168 u32 tamanho total do arquivo.
   Formato muda em atualização do jogo → PARSER_VER e mensagens claras. */
(()=>{
const PARSER_VER=1;
const td16=new TextDecoder("utf-16le"),td8=new TextDecoder("latin1");
const u32=(b,o)=>b[o]|b[o+1]<<8|b[o+2]<<16|(b[o+3]<<24>>>0);
const f32=(b,o)=>new DataView(b.buffer,b.byteOffset+o,4).getFloat32(0,true);
const cstr16=(b,o,n)=>{let e=o;while(e<o+n-1&&(b[e]|b[e+1]))e+=2;return td16.decode(b.subarray(o,e))};
const cstr8=(b,o,n)=>{let e=o;while(e<o+n&&b[e])e++;return td8.decode(b.subarray(o,e))};
const tem=(b,s,o=0)=>s.split("").every((c,i)=>b[o+i]===c.charCodeAt(0));
class ErroSave extends Error{constructor(cod,msg){super(msg);this.cod=cod}}

/* ---------- ZIP (leitura própria do diretório central; deflate pelo navegador) ---------- */
async function lerZip(buf){const b=new Uint8Array(buf);let e=-1;for(let i=b.length-22;i>=Math.max(0,b.length-66000);i--)if(u32(b,i)===0x06054b50){e=i;break}
 if(e<0)throw new ErroSave("truncado","O ZIP está incompleto (falta o final do arquivo). Baixe ou copie de novo e tente outra vez.");
 const n=b[e+10]|b[e+11]<<8,cd=u32(b,e+16);const out=[];let p=cd;
 for(let k=0;k<n;k++){if(u32(b,p)!==0x02014b50)throw new ErroSave("truncado","O ZIP está corrompido (índice interno quebrado).");
  const met=b[p+10]|b[p+11]<<8,csz=u32(b,p+20),usz=u32(b,p+24),nl=b[p+28]|b[p+29]<<8,el=b[p+30]|b[p+31]<<8,cl=b[p+32]|b[p+33]<<8,lo=u32(b,p+42);
  const nome=new TextDecoder().decode(b.subarray(p+46,p+46+nl));p+=46+nl+el+cl;if(nome.endsWith("/"))continue;
  out.push({nome,usz,ler:async()=>{const ln=b[lo+26]|b[lo+27]<<8,le=b[lo+28]|b[lo+29]<<8,ini=lo+30+ln+le;const raw=b.subarray(ini,ini+csz);
   if(raw.length<csz)throw new ErroSave("truncado","O ZIP está incompleto: um dos arquivos internos foi cortado.");
   if(met===0)return raw;if(met!==8)throw new ErroSave("formato","O ZIP usa uma compressão que o navegador não abre. Compacte de novo no formato ZIP padrão.");
   const ds=new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"));return new Uint8Array(await new Response(ds).arrayBuffer())}})}
 return out}

/* ---------- ASAV: cabeçalho em texto claro ---------- */
function lerAsav(b,origem){if(b.length<0x180)throw new ErroSave("truncado",`O arquivo ${origem} está cortado (menor que o cabeçalho).`);
 const ver=u32(b,4),tipo=u32(b,8);
 if(ver!==2&&ver!==1)throw new ErroSave("versao",`Esse save usa a versão ${ver} do formato, que o Rota 100% ainda não conhece. Pode ser uma atualização nova do jogo.`);
 if(ver===1)return{origem,ver,tipo,v1:true};
 const total=u32(b,0x168);
 if(total&&b.length<total)throw new ErroSave("truncado",`O arquivo ${origem} está incompleto: tem ${b.length.toLocaleString("pt-BR")} bytes de ${total.toLocaleString("pt-BR")}.`);
 const r={origem,ver,tipo,titulo:cstr16(b,0x28,0x100),slot:cstr8(b,0x128,0x20),data:new Date(u32(b,0x20)*1000),cripto:u32(b,0x10)>0,inicio:u32(b,0x10)||u32(b,0x14)};
 if(tipo===1){r.missao=b[0x155];r.historia=Math.round(f32(b,0x158)*10)/10;r.num=u32(b,0x15c);r.auto=/0015$/.test(r.slot)}
 return r}

/* ---------- detecção pelo conteúdo ---------- */
async function analisar(arquivo){const nome=arquivo.name||"arquivo",n=nome.toLowerCase();
 if(/^sdimg_/.test(n))throw new ErroSave("ps5",'Esse é o arquivo externo do PS5 ("sdimg_…"). Ele é protegido por uma chave que só existe dentro do console, e nenhum app consegue abrir no navegador. Exporte o arquivo interno do save (veja o guia abaixo).');
 if(n==="chives.dat")throw new ErroSave("chives",'"chives.dat" é o arquivo de perfil, não o save da história. Mande o ZIP do perfil ou o arquivo interno do save (SARC…).');
 if(arquivo.size>64*1024*1024)throw new ErroSave("formato","Arquivo grande demais para ser um save do GTA VI.");
 const buf=new Uint8Array(await arquivo.arrayBuffer());
 if(buf.length<8)throw new ErroSave("truncado","O arquivo está vazio ou cortado.");
 const slots=[];let plataforma="";
 if(tem(buf,"PK\x03\x04")){const ents=await lerZip(buf.buffer);
  if(ents.some(e=>/sdimg_/i.test(e.nome)))throw new ErroSave("ps5",'Esse ZIP tem o arquivo externo do PS5 ("sdimg_…"), que só o console abre. Exporte o arquivo interno do save (veja o guia abaixo).');
  const grupos={};ents.forEach(e=>{const m=e.nome.match(/^(.*\/)?([^\/]+)\/(v\d+)\/(0|1|manifest|blobs)$/);if(m){const k=(m[1]||"")+m[2]+"/"+m[3];(grupos[k]=grupos[k]||{nome:m[2]})[m[4]]=e}});
  for(const[k,g]of Object.entries(grupos)){if(!g["0"])continue;const b=await g["0"].ler();if(!tem(b,"ASAV"))continue;const h=lerAsav(b,g.nome.split("~")[0]);
   if(g["1"]){const c=await g["1"].ler();if(c.length>=8&&u32(c,4)!==b.length)throw new ErroSave("truncado",`O contêiner ${g.nome.split("~")[0]} está inconsistente: o cabeçalho diz ${u32(c,4).toLocaleString("pt-BR")} bytes e os dados têm ${b.length.toLocaleString("pt-BR")}.`)}
   if(h.tipo===1)slots.push(h)}
  plataforma=Object.keys(grupos).some(k=>/7952987a/i.test(k))?"Xbox / PC (perfil Xbox, VIctory ou Whiplash)":"ZIP de perfil";
  if(!Object.keys(grupos).length)throw new ErroSave("formato","Esse ZIP não tem pastas de save do GTA VI (contêineres com manifest). Confira se é o ZIP do perfil do jogo.")}
 else if(tem(buf,"ASAV")){const h=lerAsav(buf,nome);if(h.tipo===1)slots.push(h);else throw new ErroSave("formato","Esse arquivo é de configurações ou do perfil do jogador, não da história. Mande o arquivo do save (SARC…).");plataforma=h.ver===1?"PS5 (arquivo interno)":"Xbox / PC (arquivo interno)"}
 else if(tem(buf,"JSAV"))return{plataforma:"Arquivo já descriptografado (JSAV)",slots:[],jsav:true,parser:PARSER_VER};
 else throw new ErroSave("formato","Não reconheci esse arquivo como save do GTA VI. Aceito: o ZIP do perfil (Xbox/PC), o arquivo interno do save (SARC…) ou o JSAV já descriptografado.");
 if(!slots.length)throw new ErroSave("formato","Não achei nenhum save da história nesse arquivo (só configurações ou perfil).");
 slots.sort((a,b)=>b.data-a.data);return{plataforma,slots,parser:PARSER_VER}}
window.R100Save={analisar,ErroSave,lerAsav,PARSER_VER};

/* ---------- tela ---------- */
const R=window.R100,main=document.querySelector("main"),nav=document.querySelector("#side nav");if(!R||!main||!nav)return;
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sec=document.createElement("section");sec.className="view";sec.id="save";sec.setAttribute("aria-label","Analisar meu save");main.appendChild(sec);
sec.innerHTML=`<div class="card"><h2>🔎 Analisar meu save</h2>
<p class="fanW">🔒 <b>Grátis, somente leitura e só no seu aparelho.</b> O arquivo não sai do celular ou do PC, não é guardado e o app nunca altera o seu save.</p>
<label class="envF go svPick"><input type="file" id="svIn" class="sr"><span>📂 Escolher arquivo do save</span></label>
<p class="mut">A prévia mostra slot, título, data, % da história e índice de missão de cada save. Nesta etapa ainda não importa nem marca nada no seu progresso.</p>
<p class="mut">Aceita: ZIP do perfil (Xbox/PC, VIctory, Whiplash), arquivo interno do save (SARC…/ASAV) ou JSAV já descriptografado. Também dá para arrastar o arquivo para cá.</p>
<div id="svOut" role="status" aria-live="polite"></div></div>
<div class="card"><details><summary><b>Como pegar o arquivo do save</b></summary>
<ul class="svGuia"><li><b>Xbox / PC (Game Pass, VIctory, Whiplash):</b> o save fica no PC, numa pasta do perfil com o nome terminando em <code>7952987a</code>. Compacte a pasta do perfil em ZIP e escolha aqui.</li>
<li><b>PS5:</b> o arquivo que o console copia para o pendrive (<code>sdimg_…</code>) é protegido por uma chave que não sai do console. Nenhum navegador abre esse arquivo. É preciso exportar o arquivo interno (<code>SARC…</code>) com uma ferramenta de PC antes. O Rota 100% não envia seu save nem sua conta para ninguém.</li>
<li><b>Arquivo <code>chives.dat</code>:</b> é o arquivo de perfil do jogador, não o save da história — sozinho ele não abre aqui. Mande o ZIP do perfil ou o arquivo interno do save (<code>SARC…</code>).</li>
<li><b>JSAV já descriptografado:</b> se você já tem o arquivo interno exportado e descriptografado por uma ferramenta de PC (ele começa com <code>JSAV</code>), pode escolher ele direto aqui. No VIctory/Whiplash, o caminho é o mesmo do Xbox/PC: compacte a pasta do perfil (terminando em <code>7952987a</code>) em ZIP.</li>
<li><b>Nunca</b> mande o seu save para sites que pedem a sua conta. O Rota 100% lê tudo aqui mesmo.</li></ul></details></div>`;
const out=sec.querySelector("#svOut");
const fmt=d=>d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric"})+" às "+d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
async function abrir(f){out.innerHTML=`<p>Lendo <b>${hx(f.name)}</b>…</p>`;
 try{const r=await analisar(f);
  if(r.jsav){out.innerHTML=`<p>✅ Reconheci um <b>JSAV já descriptografado</b>.</p><p class="mut">A leitura do conteúdo (checklist de 100%, contadores) chega na próxima atualização.</p>`;return}
  out.innerHTML=`<p>✅ <b>${hx(r.plataforma)}</b> · ${r.slots.length} save${r.slots.length>1?"s":""} da história.${r.slots.length>1?" Escolha qual analisar:":""}</p>
  <div class="svSlots" role="radiogroup" aria-label="Saves encontrados">${r.slots.map((s,i)=>s.v1?`<div class="svSlot"><b>${hx(s.origem)}</b><small>Formato PS5 (ASAV v1): reconhecido, mas a prévia ainda não está disponível.</small></div>`:
   `<label class="svSlot"><input type="radio" name="svS" value="${i}" ${i===0?"checked":""}><span><b>${hx(s.titulo||s.slot)}</b><small>${s.auto&&!/autom/i.test(s.titulo)?"Salvamento automático · ":""}${hx(s.slot)} · ${fmt(s.data)}</small><small>História: <b>${s.historia.toLocaleString("pt-BR")}%</b> · índice de missão: ${s.missao}</small></span></label>`).join("")}</div>
  <div class="fact"><button type="button" class="go" id="svUsar">Usar este save</button></div><p class="mut" id="svMsg"></p>`;
  sec.querySelector("#svUsar").onclick=()=>{const i=+(sec.querySelector('[name="svS"]:checked')||{}).value||0,s=r.slots[i];
   sec.querySelector("#svMsg").innerHTML=`Save escolhido: <b>${hx(s.titulo||s.slot)}</b> (${s.historia.toLocaleString("pt-BR")}% da história). O conteúdo deste save é criptografado pelo jogo: a leitura do checklist de 100% e a opção de marcar no seu progresso ainda não estão disponíveis. Nada foi alterado no seu progresso.`}}
 catch(e){const msg=e instanceof ErroSave?e.message:"Não consegui ler esse arquivo. Ele pode estar corrompido ou ser de outro formato.";out.innerHTML=`<p class="svErr">⚠️ ${hx(msg)}</p>`;if(!(e instanceof ErroSave))console.error(e)}}
sec.querySelector("#svIn").addEventListener("change",e=>{const f=e.target.files[0];if(f)abrir(f);e.target.value=""});
sec.addEventListener("dragover",e=>{e.preventDefault()});sec.addEventListener("drop",e=>{e.preventDefault();const f=e.dataTransfer.files[0];if(f)abrir(f)});
const nb=document.createElement("button");nb.dataset.v="save";nb.textContent="🔎 Analisar meu save";nav.appendChild(nb);
})();

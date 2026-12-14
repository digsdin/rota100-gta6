/* Mapa de calor (animais e carros raros), animais lendários, carros raros e guias de polícia/caça/carros */
{
const R=window.R100,PTS=window.PONTOS;if(!R||!PTS)throw new Error("p1.js precisa carregar antes");
const hx=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
R.CATS.la=["🐊","Animais lendários"];R.CATS.rc=["🏎️","Carros raros"];

/* Fontes: ConquestCapped (lendários), KeenGamer (habitats), GameBrief (carros raros). Capítulos dos carros são estimativa da própria fonte. */
const LA=[["Snapmatic Buck","Grayson","Costa a nordeste de Grayson","Dica do Bret","SM-69","$6.400–11.250"],["Snapmatic Black Bear","Hamlet","Borda sul de Hamlet","Dica do Bret","SM-69","$6.800–12.000"],["Snapmatic Swamp Alligator","Buckskin Swamp","Fundo do Buckskin Swamp, oeste de Vice City","Dica do Bret","SM-69","$7.900–13.750"],["Snapmatic Panther","Belpoint","Ilha de Belpoint, oeste de Capri","Target Deck 13","SM-69","$8.600–15.000"],["Snapmatic Coyote","Belville","Fazendas ao norte de Belville","Target Deck 14","Hawk & Little Mediator","$9.500–16.750"],["Snapmatic Wild Boar","Wild Hog Point","Antiga estação de radar de Wild Hog Point","Dica do Bret","SM-69","$10.500–18.250"],["Snapmatic White Fox","Emerald Springs","Perto da Howe Dairy, norte de Emerald Springs","Target Deck 15","Hawk & Little Mediator","$10.500–18.250"],["Snapmatic Golf Course Alligator","Leaf Links","Buraco 4 do Leaf Links","Dica do Bret","SM-69","$14.250–25.000"],["Snapmatic Crocodile","Wetman Bay","Ilha entre Wetman Bay e Cottonmouth Lake","Dica do Bret","SM-69","$16.250–28.250"],["Karkinos (caranguejo gigante)","Wetman Bay","Ilha em Wetman Bay; ataca no posto de Gullet Marsh","Sem dica","SM-69","$11.500–20.250"],["Gang Panther","Frampton","Lado sudeste das Frampton Islands","Sem dica","SM-69","$7.400–13.000"]];
const RC=[["Annis Pixel Elegy","Capri","Contêiner amarelo no canteiro de obras","Veículo pesado + Cut-Off Tool",3],["Progen Royal Ruby Emerus","Vespucci Island","Garagem vigiada perto da Neptune Circle","Nada",2],["Progen Purple Drank Emerus","Waxman Island","Contêiner na Chatfield Storage","Nada",2],["Maibatsu Penumbra FF","Vespucci Island","Garagem na Neptune Circle (trancada, com alarme)","Chave do Moses (Cap. 2)",2],["Pegassi Charred Toros","La Perle","Quintal da trap house","Nada",2],["Truffade Andrew Node's Thrax","Starfish Island","Garagem de mansão perto do Sabal Cir","Missão da No Flusher",4],["Buckingham Bourbon Windsor","Stockyard","Estúdio Sound4Sound","Nada",3],["Toros dourado","Casanova Island","Garagem","Incerto",3],["Supercarro dourado","Crimson Palms","Estacionamento","Key Cloner",3],["Grotti Itali RSX","Rialto Islands","Garagem de villa em Vespucci","Key Cloner",3],["Granforma Tsunami Zorrusso","Peacock Estates","Garagem de mansão","Key Cloner",3],["Invetero Enforcer Coquette","Capri","Na frente da delegacia de Capri","Key Cloner (talvez não registre)",3],["Annis Drifter Elegy","Gellhorn Raceway","Garagem do autódromo (trancada, com alarme)","Tirar o rastreador",3],["Bravado Devil's Rope Gauntlet","Ambrosia","Garagem da Hog Stars","Nada",2],["Bravado Copperheads Gauntlet","Ambrosia","Garagem de uma casa (trancada)","Tirar o rastreador",3],["LCC Monarch Avarus","Ambrosia","Esconderijo dos Final Chapter (local incerto)","Nada",2],["Vapid Brimstone Golfer","Leaf Links","Garagem de mansão","Nada",2],["Declasse Caliente Picador","North Mariana","Contêiner","Cut-Off Tool",3],["Benefactor Nightlight Schafter","Little Cuba","Fundos do complexo Casa Guardia","Nada",2]];window.RC=RC;
/* Habitat: espécie -> bairros onde a fonte diz que aparece. r=1 raro, r=2 único */
const HAB=[["Jacaré-americano",["Grassrivers"],0],["Crocodilo-americano",["Leonida Keys","Key Lento"],0],["Iguana azul (axântica)",["Leonida Keys","Key Lento","Millport"],1],["Caimão albino",["Buckskin Swamp","Pelican Valley"],1],["Lince-negro",["Bobcat Key"],1],["Pato-mosaico",["Grassrivers"],1],["Jacaré albino",["Hamlet"],1],["Cervo malhado (piebald)",["Hamlet"],1],["Peru branco selvagem",["Mount Kalaga","Emerald Springs","Bonanza","Adler Creek"],1],["Coiote negro",["Watson Bay","Kelly"],1],["Pantera negra",["Watson Bay","Kelly"],1],["Coiote prateado",["Watson Bay","Hamlet"],1],["Coelho malhado",["Pelican River"],1],["Raposa dourada",["Kelly"],1],["Urso-negro",["Mount Kalaga"],0],["Javali",["Mount Kalaga","Emerald Springs","Bonanza"],0],["Pantera de Leonida",["Mount Kalaga","Emerald Springs"],0],["Lince",["Bobcat Key"],0],["Raposa-negra",["Emerald Springs","Watson Bay","Kelly"],0],["Gambá (opossum)",["Millport"],0]];

/* ---- seção ---- */
const sec=document.createElement("section");sec.className="view";sec.id="calor";
sec.innerHTML=`<div class="card"><h2>Mapa de calor</h2><div class="mut">Onde mais aparecem animais raros e carros raros. Quanto mais quente (amarelo), mais coisas na região. Regiões vêm dos guias; posições são por bairro.</div>
<div class="chips2" id="cM"><button data-m="ani" class="on">🐾 Animais raros</button><button data-m="car">🏎️ Carros raros</button><button data-m="la">🐊 Lendários</button></div>
<select id="cSp" class="dbq" style="margin-top:4px"></select></div>
<div class="card"><svg class="pmap" id="cMap" viewBox="0 0 1000 1000" role="img" aria-label="Mapa de calor de Leonida"></svg>
<div style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mut);margin-top:6px"><span>frio</span><span style="flex:1;height:8px;border-radius:4px;background:linear-gradient(90deg,#1f4b8a,#22e3cf,#ffd35a,#ff3d3d)"></span><span>quente</span></div></div>
<div class="card"><h3 id="cTit"></h3><div id="cL"></div></div>`;
(document.getElementById("guias")||document.getElementById("perto")).after(sec);
const nb=document.createElement("button");nb.dataset.v="calor";nb.textContent="🔥 Mapa de calor";const ref=document.querySelector('#side nav button[data-v="guias"]')||document.querySelector('#side nav button[data-v="perto"]');if(ref)ref.after(nb);

/* pontos novos (lendários e carros) entram na lista única */
const box=document.createElement("div");box.hidden=true;sec.appendChild(box);
const mk=(id,cat,nome,bairro,txt,cap)=>{const c=R.B[bairro]||null;const el=document.createElement("label");el.className="tl";el.innerHTML=`<b>${hx(nome)}</b>`;box.appendChild(el);
 PTS.push({id,src:"x",cat,nome,txt,bairro:c?bairro:null,x:c?c[0]:null,y:c?c[1]:null,cap,capEst:cat==="rc",perdivel:false,prazo:null,el,inp:{}})};
LA.forEach((a,i)=>mk("la"+i,"la",a[0],a[1],`${a[2]} · ${a[3]} · ${a[4]} · ${a[5]}`,a[3].startsWith("Target")?2:2));
RC.forEach((c,i)=>mk("rc"+i,"rc",c[0],c[1],`${c[2]} · precisa: ${c[3]}`,c[4]));

let mode="ani";
const heat=v=>{const t=Math.max(0,Math.min(1,v));const st=[[31,75,138],[34,227,207],[255,211,90],[255,61,61]];const x=t*3,i=Math.min(2,Math.floor(x)),f=x-i,a=st[i],b=st[i+1];return`rgb(${a.map((c,k)=>Math.round(c+(b[k]-c)*f)).join(",")})`};
function cells(){const sp=document.getElementById("cSp").value,m={};
 if(mode==="ani"){HAB.filter(h=>sp==="*"?h[2]>=1:h[0]===sp).forEach(h=>h[1].forEach(b=>{(m[b]=m[b]||[]).push(h[0]+(h[2]?" (raro)":""))}))}
 else{const cat=mode==="car"?"rc":"la";PTS.filter(p=>p.cat===cat&&p.bairro&&(S.spAll||p.cap<=S.cap)).forEach(p=>{(m[p.bairro]=m[p.bairro]||[]).push(p)})}
 return m}
function draw(){const sel=document.getElementById("cSp");sel.hidden=mode!=="ani";
 const m=cells(),mx=Math.max(1,...Object.values(m).map(a=>a.length));
 let h=R.REG+`<defs><filter id="blr"><feGaussianBlur stdDeviation="18"/></filter></defs><style>.rl{font:700 22px Inter;fill:#ffffff55;text-anchor:middle}.hl{font:600 15px Inter;fill:#fff;text-anchor:middle;paint-order:stroke;stroke:#081a2a;stroke-width:4;pointer-events:none}</style><g filter="url(#blr)">`;
 const ent=Object.entries(m).filter(([b])=>R.B[b]);ent.forEach(([b,a])=>{const[x,y]=R.B[b],t=a.length/mx;h+=`<circle cx="${x}" cy="${y}" r="${45+t*55}" fill="${heat(.25+t*.75)}" opacity="${.55+t*.35}"/>`});h+="</g>";
 {const cw=(document.getElementById("cMap").getBoundingClientRect().width||600),fs=Math.min(30,Math.max(15,12*1000/cw)),ocup=[];
 ent.slice().sort((a,b)=>b[1].length-a[1].length).forEach(([b,a])=>{const[x,y]=R.B[b],t=`${b} · ${a.length}`,w=t.length*fs*.56,hh=fs*1.2;
  for(const dy of [0,hh,-hh,2*hh,-2*hh]){const bx={x0:x-w/2,x1:x+w/2,y0:y+dy-hh/2,y1:y+dy+hh/2};
   if(!ocup.some(o=>bx.x0<o.x1&&bx.x1>o.x0&&bx.y0<o.y1&&bx.y1>o.y0)){ocup.push(bx);h+=`<text x="${x}" y="${y+dy+fs*.35}" class="hl" style="font-size:${fs.toFixed(1)}px">${hx(t)}</text>`;break}}})}
 document.getElementById("cMap").innerHTML=h;
 const T=document.getElementById("cTit"),L=document.getElementById("cL");
 if(mode==="ani"){T.textContent=sel.value==="*"?"Regiões com mais animais raros":"Onde aparece: "+sel.value;
  L.innerHTML=ent.sort((a,b)=>b[1].length-a[1].length).map(([b,a])=>`<div class="prow"><span>🐾</span><div><b>${hx(b)}</b><small>${hx(a.join(", "))}</small></div><button class="ghost" data-go="${hx(b)}" style="margin-left:auto">🧭</button></div>`).join("")+`<p class="mut" style="font-size:12px">Os raros aparecem onde a espécie comum vive, mas com pouca frequência. Estude com binóculo: conta para o 100%.</p>`}
 else{const cat=mode==="car"?"rc":"la",list=PTS.filter(p=>p.cat===cat&&(S.spAll||p.cap<=S.cap));T.textContent=(mode==="car"?"Carros raros":"Animais lendários")+` (${list.filter(R.isDone).length}/${list.length})`;
  L.innerHTML=list.map(p=>`<div class="prow ${R.isDone(p)?"d":""}" data-open="${p.id}"><span>${R.CATS[cat][0]}</span><div><b>${hx(p.nome)}</b><small>${hx(p.bairro||"")} · ${hx(p.txt)}</small></div></div>`).join("")+(mode==="car"?`<p class="mut" style="font-size:12px">Capítulo mínimo é estimativa da fonte, não confirmado no jogo.</p>`:`<p class="mut" style="font-size:12px">Os 9 Snapmatic liberam com dicas do Bret (Cap. 2). Use a Killtelligence SM-69 e mire na cabeça ou no coração para carcaça perfeita.</p>`)}}
document.getElementById("cSp").innerHTML=`<option value="*">Todos os raros</option>`+HAB.map(h=>`<option>${hx(h[0])}</option>`).join("");
document.getElementById("cSp").onchange=draw;
document.getElementById("cM").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;mode=b.dataset.m;document.querySelectorAll("#cM button").forEach(x=>x.classList.toggle("on",x===b));draw()};
sec.addEventListener("click",e=>{const o=e.target.closest("[data-open]"),g=e.target.closest("[data-go]");if(o)R.ficha(R.byId(o.dataset.open));if(g){const c=R.B[g.dataset.go];R.setMe(c[0],c[1]);(document.querySelector('#side nav button[data-v="perto"]')||{}).click()}});
document.addEventListener("click",e=>{if(e.target.closest('[data-v="calor"]'))setTimeout(draw,0)});
new MutationObserver(()=>{if(sec.classList.contains("on"))draw()}).observe(document.getElementById("ficha"),{attributes:true,attributeFilter:["class"]});

/* ---- guias novos ---- */
const L_=(b,t)=>`<button class="plink" data-place="${b}">${t||b}</button>`;
const G=document.getElementById("guias");
if(G)G.insertAdjacentHTML("beforeend",[["🚓 Polícia: como fugir e limpar a ficha",`<p>As estrelas mudam de aparência conforme o que a polícia sabe: respondendo, suspeito desconhecido, em perseguição, perdeu de vista e "heat".</p>
<h3>Fugindo</h3><p>Saia do círculo de busca e da linha de visão. Esconda-se no mato, use escadas e portas abertas, ou fique abaixado num carro parado. Pule e deslize por cima dos capôs para não perder velocidade. Se chamarem cães (K9), não pare de se mexer. Os policiais não aparecem no minimapa: use o Foco para vê-los.</p>
<h3>Limpando o "heat"</h3><p>Cada ícone embaixo das estrelas é uma pista: troque acessório ou cabelo, troque a roupa, pinte ou troque o carro, guarde a arma longa, separe o Jason da Lucia e destrua as câmeras do local (as de nuvem não dá). Sangue na roupa: tome banho na casa segura.</p>
<h3>Se morrer ou for preso</h3><p>Perde o dinheiro do bolso, as armas que não são suas e, provavelmente, as bolsas que carregava. As armas compradas voltam pelo porta-malas ou pelo armário da Ammu-Nation. Por isso: deposite sempre.</p><p>Evite matar policiais: a resposta fica muito mais pesada.</p>`],
["🐊 Caça: os 11 lendários",`<p>São 9 Snapmatic (com dicas do Bret a partir do Cap. 2) e 2 secretos. Os mais valiosos: o crocodilo de ${L_("Wetman Bay")} (até ~US$ 28 mil) e o jacaré do campo de golfe de ${L_("Leaf Links")} (até ~US$ 25 mil).</p>
<p>Outros: urso em ${L_("Hamlet")}, cervo perto de ${L_("Grayson")}, jacaré do pântano em ${L_("Buckskin Swamp")}, pantera em ${L_("Belpoint")}, coiote em ${L_("Belville")}, javali em ${L_("Wild Hog Point")}, raposa branca em ${L_("Emerald Springs")}. Os secretos: o Karkinos em ${L_("Wetman Bay")} e a pantera das ${L_("Frampton","Frampton Islands")}.</p>
<p>Use a SM-69 (ou a Hawk & Little Mediator para coiote e raposa) e atire na cabeça ou no coração. A lista completa está no 🔥 Mapa de calor.</p>`],
["🏎️ Carros raros",`<p>Em GTA 6 os carros raros não aparecem aleatoriamente: ficam em garagens, contêineres e esconderijos fixos. Muitos precisam do Key Cloner (trabalho do Randy) ou do Cut-Off Tool.</p>
<p>Os melhores bairros: ${L_("Vespucci Island")} (Emerus, Penumbra FF, Itali RSX), ${L_("Ambrosia")} (Gauntlets dos motoqueiros) e ${L_("Leaf Links")}. Cuidado com rastreadores: carro rastreado puxa a polícia.</p>
<p>A lista com os 19 está no 🔥 Mapa de calor → Carros raros.</p>`]].map(([t,b])=>`<details class="card art"><summary style="cursor:pointer"><b style="font-size:17px">${t}</b></summary>${b}</details>`).join(""));
}

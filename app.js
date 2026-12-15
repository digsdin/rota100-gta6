/* busca tolerante (sem acento, prefixo e erro de digitação) usada em todo o app */
window.fmtN=n=>Number(n||0).toLocaleString("pt-BR"); /* milhar brasileiro na exibição: 3.158 */
window.nzz=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
window.lvz=(a,b)=>{const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]};
window.casa=(q,t)=>{q=nzz(q).trim();if(!q)return true;t=nzz(t);if(t.includes(q))return true;const W=t.split(/[^a-z0-9]+/).filter(Boolean);
 const Q=q.split(/[^a-z0-9]+/).filter(w=>w.length>1);if(!Q.length)return false;
 return Q.every(v=>W.some(w=>w.startsWith(v)||(v.length>=4&&lvz(w.slice(0,v.length+1),v)<=(v.length>6?2:1))||(v.length>=4&&lvz(w,v)<=(v.length>6?2:1))))};

const CH=[
{n:"Capítulo 1",m:"Prologue|Gone Fishing|Gear Up|Just A Scratch|Lab Fees|Unwanted Attention|Pipework|Hey Arnold!|Island Dreams|Feng Shui|Coming Home|Buck Me|Clean Up After Donnie|Down to Earth|Clear Skies|Day Release|Swamped|Don Gone|Recalibration|Tourist Trap|Home Sweet Home|Discharge Time",
t:[["warn","<b>Meditação:</b> faça todos os pontos que aparecerem agora. O troféu dos 18 pontos pode ser perdido por causa de uma meditação do Capítulo 1."],["","<b>Hábitos desde já:</b> escaneie com o WAiNK todo veículo novo (inclusive barcos e aeronaves), estude animais com binóculo, segure toda arma nova e destrua os flamingos."]]},
{n:"Capítulo 2",m:"What's in the Bag?|Ambulance Chaser|Just Moved In|Girls' Trip|Moses|Daily Driver|Slam Dunk|Breakfast Run|Coffee Break|Afternoon Delight|Thrillbillies|Twist Wrist, Smash, Grab|Checking Out",
t:[["","<b>Missões opcionais:</b> faça assim que aparecerem. As linhas de missão liberam a receptação e os trabalhos em banco."],["","<b>Cartas:</b> priorize a coleção Vice City Flamingos (24 cartas), que libera o filtro Bubblegum depois da história."]]},
{n:"Capítulo 3",m:"Welcome to Vice City|Dealer's Choice|Meet the Heders|Dubious Provenance|Mami Knows Best|South Leonida Real Estate|Tyrone|Here, Kitty Kitty|Kitty Litter Labs|Spin On This|Car Service|Top Billing|Boobie Time|First Impressions|Caught Slipping|Crosstown Traffic|Credit Check|Steal the Zorrusso for Randy|Sinfreontera National Bank|Security Expert|Ride or Die|Company Property|The Missing Link|Safe Word|Cooties|Bricked Up|Hidden Charges|The Cartel Heist",
t:[["","<b>Chegou em Vice City:</b> os pontos WAiNK só contam a pé, e a área urbana de Vice City e Vice Beach é a melhor para eles. Vá escaneando enquanto anda entre as missões."],["","<b>Crimes:</b> nas Gang Operations, pegue todos os valores na primeira visita, porque demora muito para reaparecer."]]},
{n:"Capítulo 4",m:"Ocean Beach|Another Life|Company Cars|Lawyer Up|Party Hard|Heavy Lifting|Photo/Shoot|Randy's Wish List|Delivery Day|Making Gainz|Watch It|Cash Injections|Amateur Hour|Dirty Work|Too Much Baggage|Adventures in Babysitting|Fresh Evidence|Child's Play|Headliners|Close Surveillance|Delivery Method|Team Building|Fully Catered|VCIA Takedown|Sunset|Starting from Zero",
t:[["","<b>Wish List do Randy:</b> é o caminho mais rápido para os US$ 200 mil em veículos receptados."],["","<b>Ocean Beach:</b> os supercarros ficam perto dos hotéis. Ótimo para escanear veículos."]]},
{n:"Capítulo 5",m:"Bird in the Hand|Taking Liberties|VC Baby|Doggie Bag|Operation Savage Glory|Protective Custody|The End of the Road",
t:[["","<b>Depois dos créditos:</b> o jogo te volta para antes da missão final e abre a seção de 100% nas estatísticas. Siga a aba <b>Checklist</b> e a aba <b>Mapa</b> região por região."]]}];
const REQ=[
["História e tarefas",[
["story","Missões da história",96,96,50,"Conta pela aba Rota"],["opt","Tarefas opcionais",100,100,6,"Strangers & Freaks, meditações e pesca do Cal contam"],["gang","Gang Operations",39,39,3,"Pegue tudo na 1ª visita"],
["bank","Bank Jobs",22,22,2,"Grandes: caixa + cofre + Vault"],["pay","Payday Loans",7,7,2,"Caixa, balcão e cofre dos fundos"],["smash","Smash 'N' Grabs",34,35,2,"Penhores e joalherias"],
["stick","Stick Ups",50,91,2,"50 lojas diferentes"],["fn","Narcóticos receptados (US$ mil)",100,100,2,""],["fj","Joias receptadas (US$ mil)",100,100,2,""],
["fm","Notas marcadas receptadas (US$ mil)",250,250,2,""],["vault","Vaults",8,8,2,"Siga os carros-fortes · 4 estrelas"],["fv","Veículos receptados (US$ mil)",200,200,2,"Wish List do Randy"]]],
["Exploração e atividades",[
["kenton","Conjuntos do Kenton",5,7,1,"Faça os 7 por causa das Underwater"],["cards","Conjuntos de cartas",15,18,1,"480 cartas no total"],["waink","Locais WAiNK",100,100,1,"Só a pé"],
["under","Underwater Discoveries",33,33,1,"Saem com os 7 conjuntos do Kenton"],["mags","Revistas, livros e HQs",30,34,1,"Inclui Book Swaps"],["med","Pontos de meditação",15,18,1,"Jason e Lucia contam separado"],
["flam","Cocaine flamingos",100,125,1,"Só os rosa com bico preto e branco"],["play","Playlists únicas",2,2,1,"Escaneie pôsteres"],["style","Estilos descobertos",70,79,1,"Tatuagens + relógios"],
["race","Corridas únicas vencidas",30,40,1,""],["rgold","Ouro em Race Challenges",10,13,1,"Escolha as 10 mais fáceis"],["shoot","Ouro nos estandes de tiro",42,42,1,"Passe de US$ 5 · Griffin 18 + Rodgers 24"],
["vg","Videogames jogados",4,4,1,"Só iniciar conta"],["pool","Adversários de sinuca",5,7,1,""],["golf","Minigolfe",2,3,1,"Os campos grandes não contam"],
["hoop","Cestas de basquete",90,100,1,""],["drone","Drone Time Trials",42,42,1,"14 locais × 3"],["stunt","Stunts",300,397,1,"Under the Bridges são os mais rápidos"],
["chal","Challenges",70,80,1,"Deixe por último"],["bret","Target Decks do Bret",15,15,1,"Só Jason · SM-69"]]],
["Descoberta",[["veh","Veículos escaneados",200,277,1,"Standout não conta"],["wpn","Armas padrão",50,66,1,"Ammu-Nation Expanded"],["ani","Animais estudados",100,255,1,"Com binóculo"]]]];
const REG={lummox:["Lummox County","Target Decks do Bret (só com o Jason).",["bret"]],gellhorn:["Port Gellhorn","Vans, caminhões e a garagem do Moses, para os veículos.",["veh"]],norte:["Interior norte","Fauna para os animais estudados.",["ani"]],pantano:["Pântanos","O melhor lugar para animais. Leve o binóculo.",["ani"]],vicedale:["Vice-Dale County","55 saltos de veículo só aqui. Foque nos stunts.",["stunt"]],vicecity:["Vice City","WAiNK a pé, bancos, Vaults, Smash 'N' Grabs, basquete, sinuca e minigolfe.",["waink","bank","vault","smash","hoop","pool","golf"]],beach:["Vice Beach","WAiNK a pé e supercarros perto dos hotéis de Ocean Beach.",["waink","veh"]],keys:["Key Lento / mar","Marcador verde KR do Kenton, naufrágios e Underwater Discoveries. Também carros comuns para escanear.",["kenton","under","veh"]]};
const CATS=[["Meditação","meditation"],["HQs","comics"],["Easter eggs","easter-egg"],["Cofres","safe-179"]];
const M="https://www.gtabase.com/gta-6/map/";
let S={m:{},r:{},open:{0:1},hide:0};
try{Object.assign(S,JSON.parse(localStorage.getItem("gta6r2")||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem("gta6r2",JSON.stringify(S))}catch(e){}};
const allM=CH.flatMap((c,i)=>c.m.split("|").map((n,j)=>i+"-"+j));
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
function drawChaps(){
 document.getElementById("chaps").innerHTML=CH.map((c,i)=>{const ms=c.m.split("|");const d=ms.filter((_,j)=>S.m[i+"-"+j]).length;const op=S.open[i];
 return `<div class="card chap"><div class="chhead" data-ch="${i}"><div><h2>${c.n}</h2><div class="mut">${d}/${ms.length} missões</div></div><span style="font-size:20px">${op?"▾":"▸"}</span></div>
 <div class="mini"><i style="width:${d/ms.length*100}%"></i></div>
 <div class="${op?"":"hidden"}">${c.t.map(t=>`<div class="tip ${t[0]}">${t[1]}</div>`).join("")}
 ${ms.map((n,j)=>{const k=i+"-"+j,dn=S.m[k];if(S.hide&&dn)return"";return `<label class="ms ${dn?"d":""}"><span class="num">${j+1}</span><input type="checkbox" data-m="${k}" ${dn?"checked":""}><span>${esc(n)}</span></label>`}).join("")}</div></div>`}).join("");
 document.getElementById("hideDone").textContent=S.hide?"Mostrar concluídas":"Ocultar concluídas";
}
function val(r){return r[0]==="story"?allM.filter(k=>S.m[k]).length:Math.max(+S.r[r[0]]||0,+(S.save&&S.save.r&&S.save.r[r[0]])||0)} /* união com o contador do save: nunca diminui o que você marcou */
function drawReqs(){
 document.getElementById("reqs").innerHTML=REQ.map(g=>`<div class="card"><div class="grp">${g[0]}</div>${g[1].map(r=>{const v=val(r),ok=v>=r[2];
 return `<div class="req ${ok?"ok":""}"><div class="nm">${r[1]}<span class="w">${r[4]}% do Checklist</span>${S.save&&S.save.r&&+S.save.r[r[0]]>(+S.r[r[0]]||0)?`<span class="w svTag">📥 contador do save: ${S.save.r[r[0]]}</span>`:""}<small>Meta ${r[2]}${r[3]>r[2]?" de "+r[3]:""}${r[5]?" · "+r[5]:""}</small></div>
 <div class="ctr">${r[0]==="story"?`<span class="of">${v}/${r[2]}</span>`:`<button data-d="-1" data-k="${r[0]}">−</button><input inputmode="numeric" data-k="${r[0]}" value="${v}"><button data-d="1" data-k="${r[0]}">+</button>`}</div>
 <div class="bar"><i style="width:${Math.min(100,v/r[2]*100)}%"></i></div></div>`}).join("")}</div>`).join("");
}
function totals(){
 const all=REQ.flatMap(g=>g[1]);let p=0,ok=0;
 all.forEach(r=>{const f=Math.min(1,val(r)/r[2]);p+=f*r[4];if(f>=1)ok++});
 {const ex=window.R100Extra&&window.R100Extra();if(ex&&ex[1])p=p*(100-ex[2])/100+ex[2]*ex[0]/ex[1]} /* camadas do mapa entram no % com peso próprio */
 p=Math.floor(p*1000)/1000; /* até 3 casas: 1 item de camada (0,007%) já aparece */
 document.getElementById("pct").textContent=String(p).replace(".",",")+"%";document.getElementById("pct").dataset.v=p;document.getElementById("ring").style.setProperty("--p",p);
 document.getElementById("sMis").textContent=allM.filter(k=>S.m[k]).length+"/"+allM.length;
 document.getElementById("sReq").textContent=ok+"/35";
 const nx=CH.findIndex((c,i)=>c.m.split("|").some((_,j)=>!S.m[i+"-"+j]));
 document.getElementById("sNext").textContent=nx<0?"Pós-história":"Cap. "+(nx+1);
}
function regInfo(r){
 document.querySelectorAll(".reg").forEach(g=>g.classList.toggle("sel",g.dataset.r===r));
 const el=document.getElementById("regInfo");
 if(!r){el.innerHTML='<h3>Escolha uma região</h3><div class="mut">Toque no mapa para ver o que fazer em cada região e como está seu progresso nela.</div>';return}
 const x=REG[r],all=REQ.flatMap(g=>g[1]);
 el.innerHTML=`<h2>${x[0]}</h2><div class="mut">${x[1]}</div><div class="chips">${x[2].map(k=>{const q=all.find(a=>a[0]===k);return `<span class="chip">${q[1]}: <b>${val(q)}/${q[2]}</b></span>`}).join("")}</div>`;
}
function all(){drawChaps();drawReqs();totals()}
document.addEventListener("click",e=>{
 const t=e.target.closest("[data-v],[data-ch],[data-d],.reg,#hideDone,#reset");if(!t)return;
 if(t.dataset.v){document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b===t));document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id===t.dataset.v));window.scrollTo({top:0,behavior:"smooth"});return}
 if(t.dataset.ch!==undefined){const i=t.dataset.ch;S.open[i]=S.open[i]?0:1;save();drawChaps();return}
 if(t.dataset.d){const k=t.dataset.k,r=REQ.flatMap(g=>g[1]).find(a=>a[0]===k);S.r[k]=Math.max(0,Math.min(r[3],(+S.r[k]||0)+ +t.dataset.d));save();drawReqs();totals();return}
 if(t.classList.contains("reg")){regInfo(t.dataset.r);return}
 if(t.id==="hideDone"){S.hide=S.hide?0:1;save();drawChaps();return}
 if(t.id==="reset"&&confirmReset()){S={m:{},r:{},open:{0:1},hide:0,i:{},ic:0};save();
all();regInfo(null);drawI()}
});
let armed=0;function confirmReset(){const b=document.getElementById("reset");if(armed){armed=0;b.textContent="Zerar tudo";return true}armed=1;b.textContent="Toque de novo para confirmar";setTimeout(()=>{armed=0;b.textContent="Zerar tudo"},3000);return false}
document.addEventListener("change",e=>{
 if(e.target.dataset.m){S.m[e.target.dataset.m]=e.target.checked;save();drawChaps();drawReqs();totals()}
 else if(e.target.dataset.k){const k=e.target.dataset.k,r=REQ.flatMap(g=>g[1]).find(a=>a[0]===k);S.r[k]=Math.max(0,Math.min(r[3],parseInt(e.target.value)||0));save();drawReqs();totals()}
});
document.getElementById("cats").innerHTML=CATS.map(c=>`<a class="cat" target="_blank" rel="noopener" href="${M}?feature=${c[1]}">📍 ${c[0]}</a>`).join("");

const IS=[
{c:1,t:"Libere o comprador",r:[],d:"<p>Siga a história até o <b>Donnie</b> falar do roubo dos Kingfishers e o <b>depósito do Brian</b> abrir. Antes disso, não há para quem vender.</p><p>Escolha um carro bom e fique com ele: o porta-malas é o seu estoque.</p>",l:[["i","Libera a venda de mercadoria"]]},
{c:1,t:"Abra a conta BuckMe",r:[],d:"<p>A conta abre na missão <b>\"Buck Me\"</b>. A partir daqui, <b>deposite tudo depois de cada roubo</b>: dinheiro no bolso se perde se você morrer ou for preso.</p><p>Acima de US$ 5.000, a conta rende juros.</p><p><b>Pensando no final:</b> o melhor final depende de escolhas que você faz desde o começo, incluindo o seu estilo de jogo. Veja a aba 🎬 Finais (tem spoiler).</p>",l:[["i","Juros acima de $5k"],["a","Afeta o final"]]},
{c:1,t:"Acampamento Kingfishers",r:["keys"],d:"<p>Vá ao <b>Fishing Shacks</b>, a noroeste de Key Lento, de barco ou de carro. Limpe o acampamento e abra a <b>caixa de armas no barraco mais perto da água</b>.</p>",l:[["w","Kingfisher W-22"],["m","~$2.000"],["a","Local guardado"]],m:2000,g:["Kingfisher W-22"]},
{c:1,t:"Viagem pelas Permit Keys",r:["keys"],d:"<p>Saia de barco de Key Lento para o sudoeste.</p><p><b>1.</b> No barco de madeira encalhado a oeste de Maroon Key, abra a escotilha.<br><b>2.</b> Na margem da ilha mais ao norte, ao lado de um barco inclinado, está a escopeta.</p>",l:[["w","Assassin Nipper .38"],["w","Smuggler Gorse 425"]],g:["Assassin Nipper .38","Smuggler Gorse 425"]},
{c:1,t:"Snipers de Hamlet",r:["pantano"],d:"<p><b>Manatee Motel</b>, ao sul de Hamlet: resolva o ataque do tigre e abra a maleta.</p><p>Numa <b>estrada secundária perto de Hamlet</b> (Grassrivers), siga o tiro, ache o caçador ferido <b>Todd</b> e ajude a dupla.</p>",l:[["w","Kingfisher's Laird 350"],["w","Hunter's Laird 350"],["a","Tigre!"]],g:["Kingfisher's Laird 350","Hunter's Laird 350"]},
{c:1,t:"Escopeta da Hamlet Storage",r:["vicedale"],d:"<p>A partir da <b>Hamlet Pawn</b>, vá ao pátio dos fundos da Hamlet Storage. Entre pela porta perto da <b>cerca coberta de azul e da caçamba verde</b>. A maleta fica ao lado do dinheiro.</p>",l:[["w","Marabunta Grande Hobo"]],g:["Marabunta Grande Hobo"]},
{c:1,t:"Barracos de Pelican Valley",r:["pantano"],d:"<p>Nos <b>dois barracos de Pelican Valley</b>, ao sul de Hamlet, procure o marcador de arma colecionável.</p><p>O revólver está <b>no chão do barraco em ruínas</b>. A SM-69 está no <b>deque de madeira lateral, ao lado das carcaças</b>. Dá para pegar sem luta.</p><p><b>Dica:</b> a SM-69 é a arma que você vai usar nos Target Decks do Bret.</p>",l:[["w","Cruel Huntsman's SM-69"],["w","Swamp Bait Akulus"],["i","Capítulo não confirmado"]],g:["Cruel Huntsman's SM-69","Swamp Bait Akulus"]},
{c:1,t:"Bunker do trailer em Griffin",r:[],w:"Griffin",d:"<p>Do outro lado da rua do <b>Griffin Shooting Range</b> fica um parque de trailers cercado.</p><p>Pule o portão, siga os <b>canos vermelhos até o trailer azul</b>, abra o <b>alçapão no chão da cozinha</b> e desça a escada. A Type 9 está na bancada; a H-AT, ao lado dos cofres.</p>",l:[["w","Conspiracist Type 9"],["w","Hauners H-AT"],["i","Capítulo não confirmado"]],g:["Conspiracist Type 9","Hauners H-AT"]},
{c:1,t:"Posto de pesquisa (códigos)",r:["pantano"],d:"<p>No <b>posto de pesquisa abandonado</b> no sudoeste de Pelican Valley:</p><p><b>1.</b> Computador: digite <code>CLEAVES</code><br><b>2.</b> Cofre: <code>0072</code><br><b>3.</b> Porta da doca: <code>0212</code></p>",l:[["w","Crabshack VF5"],["i","Puzzle com código"]],g:["Crabshack VF5"]},
{c:1,t:"Casa de palafita em Key Lento",r:["keys"],d:"<p>Na <b>costa noroeste de Key Lento</b>, perto do Mini Mart, tem uma casa sobre palafitas.</p><p>Suba a escada externa até o andar de cima e procure no <b>quarto dos fundos e no banheiro</b>.</p>",l:[["w","Unpacked Comshot 12"]],g:["Unpacked Comshot 12"]},
{c:1,t:"Island Dreams: libere o mergulho",r:["keys"],d:"<p>A missão <b>Island Dreams</b> (Jason, com o Kenton Rees) te dá equipamento de mergulho e detector de metal. Durante ela, <b>salve o Dobbs do tubarão</b>: é a melhor escolha.</p><p>Depois da missão, o Kenton entra em contato e o mapa ganha <b>áreas de busca no mar</b>. O equipamento sai de graça no <b>Island Dreams Boat Charters</b>. Cada naufrágio dá tesouro para vender e conta para o 100%.</p>",l:[["i","Mergulho liberado"],["i","Conta para o 100%"],["a","Tubarão"]]},
{c:1,t:"Armazém Black Eagle (Griffin)",r:[],w:"Griffin / Balsero",d:"<p>No <b>armazém ao lado da Ammu-Nation Black Eagle</b>, perto do Griffin Shooting Range:</p><p><b>1.</b> Use a <b>empilhadeira</b> para tirar os paletes da frente da maleta, ou passe pela <b>fresta da cerca com a Lucia</b>.<br><b>2.</b> No escritório: porta <code>789987</code>, cofre <code>031462</code>.</p>",l:[["w","Black Eagle M306 TMR"],["w","Black Eagle Kalinga .50"],["i","Capítulo não confirmado"]],g:["Black Eagle M306 TMR","Black Eagle Kalinga .50"]},
{c:1,t:"Venda no Brian",r:[],d:"<p>Leve a carga ao depósito do Brian (código <b>7700</b>). O pagamento chega na <b>caixa de correio da casa segura</b> alguns dias depois, no tempo do jogo.</p><p>Guarde os rifles no porta-malas pela roda de armas.</p>",l:[["i","Pagamento na caixa de correio"]]},
{c:1,t:"Dinheiro no caminho",r:["keys","pantano"],d:"<p><b>Recuperações em Keys:</b> 4 locais, de caminhonete off-road.</p><p><b>Avião caído:</b> siga a fumaça a partir da ponte da interestadual. Pegue o que der e saia antes da explosão.</p><p><b>Barcos explodindo:</b> fique atento ao aviso sonoro. Seja rápido, porque tem tubarão.</p>",l:[["m","~$3.600 (Keys)"],["m","$1.500–2.000 (barcos)"],["a","Emboscada no avião"]],m:5100},
{c:1,t:"Meditação imperdível",r:[],d:"<p>Depois de <b>\"Down to Earth\"</b>, fale com a Lucia na cozinha na manhã seguinte, vá ao pátio e aceite.</p><p>É o <b>único conteúdo perdível</b> da platina.</p>",l:[["a","Perdível!"],["i","Troféu da meditação"]]},
{c:1,t:"Prepare a volta da Lucia",r:[],d:"<p>Entre a primeira ligação dela e <b>\"Coming Home\"</b>: compras da casa, flores e colar, buscar as roupas dela com o Andy e arrumar a casa do Jason.</p>",l:[["i","Falas exclusivas"]]},
{c:2,t:"Carros para o Moses",r:["gellhorn"],d:"<p>Na missão do Moses você ganha o <b>pé de cabra</b>, que rouba carro sem quebrar o vidro nem disparar alarme.</p><p>Antes de cada roubo, escaneie com o <b>WAiNK</b>: ele mostra alarme, rastreador e valor de revenda.</p>",l:[["m","~$1.000/carro"],["i","Pé de cabra grátis"]],m:5000},
{c:2,t:"Junte US$ 15.000",r:[],d:"<p>Uma missão perto do <b>fim do Capítulo 2</b> exige US$ 15.000. Não gaste à toa.</p><p>Se sobrar: a garagem mais barata custa <b>US$ 4.000</b>. Nunca use o carro registrado para crimes.</p>",l:[["a","Meta: $15k"]]},
{c:2,t:"Chapéu do Arthur Morgan",r:["gellhorn"],d:"<p>Easter egg de <b>Red Dead Redemption 2</b>. Na <b>Orchard Avenue, no sul de Port Gellhorn</b>, procure a casa azul com bandeira americana e balões na entrada. Às vezes tem um bazar de garagem lá.</p><p>O <b>Genuine Cowboy Hat</b> não está nas mesas: ele fica <b>em cima do case de guitarra preto, no sofá</b>. Custa só <b>US$ 35</b>, e o Jason e a Lucia podem usar.</p><p>Se o bazar não estiver montado, volte outro dia.</p>",l:[["i","Easter egg RDR2"],["m","−$35"]],m:-35},
{c:2,t:"A casa do Inferno (de noite)",r:["gellhorn"],d:"<p>Vá à <b>Circles of Hell House</b>, no norte de Port Gellhorn, entre <b>20:00 e 04:00</b>. Participe do ritual, <b>derrote o Satanás</b> e pegue a escopeta na base do trono de madeira entalhada.</p>",l:[["w","Hellspawn Comshot 12"],["a","Chefe"],["i","Só à noite"]],g:["Hellspawn Comshot 12"]},
{c:3,t:"Assaltos e receptadores",r:["vicecity"],d:"<p>Agora os assaltos a lojas e joalherias rendem bem.</p><p><b>Joias</b> vão para o Yasmani. <b>Carros</b> vão para o Moses, o Randy ou a Pay 'n' Spray. Vender no lugar errado paga bem menos.</p>",l:[["m","Renda alta"]]},
{c:3,t:"Contratos de veículos",r:["vicecity","gellhorn"],d:"<p>Com o upgrade de <b>clonar chave</b>, os contratos do Moses e do Randy pagam <b>mais de US$ 10.000 por carro</b>.</p>",l:[["m","$10.000+/carro"]],m:10000},
{c:3,t:"Arsenal de Vice City",r:["vicecity","keys"],d:"<p>Quando estiver por Vice City, passe nestes lugares:</p><p><b>Mercenary LMG 6:</b> na área de cargas norte do <b>Port Vice City</b>. Chegue pela água, suba a escada, passe do contêiner azul para o bege e arrombe o <b>contêiner amarelo da Scoop</b>.</p><p><b>Quarter Mile ES9:</b> limpe a operação ilegal da <b>Chatfield Storage & Logistics</b>, em Waxman Island, a leste do centro.</p><p><b>La Polilla Negra KZ-59:</b> limpe o esconderijo no <b>Palmer Fishing Warehouse</b>, em Watson Bay.</p><p><b>Drug Mule KZ-59:</b> na costa norte de <b>Riquezas Keys</b>, mergulhe onde boiam pacotes de droga. O fuzil fica ao lado de uma lancha afundada.</p>",l:[["w","Mercenary LMG 6"],["w","Quarter Mile ES9"],["w","La Polilla Negra KZ-59"],["w","Drug Mule KZ-59"],["i","Capítulo não confirmado"]],g:["Mercenary LMG 6","Quarter Mile ES9","La Polilla Negra KZ-59","Drug Mule KZ-59"]},
{c:3,t:"A melhor escopeta",r:["gellhorn"],d:"<p>A <b>Gutterball Moreland 850</b> é a pump mais forte de curta distância. Invada a operação ilegal da <b>Kolt & Associates no Kingpin Bowling</b>, em Port Gellhorn, e pegue a maleta <b>em cima da mesa de sinuca</b>.</p>",l:[["w","Gutterball Moreland 850"]],g:["Gutterball Moreland 850"]}];
const GUNS=[["Kingfisher W-22","Rifle silenciado"],["Assassin Nipper .38","Pistola silenciada"],["Smuggler Gorse 425","Escopeta"],["Kingfisher's Laird 350","Sniper"],["Hunter's Laird 350","Sniper"],["Marabunta Grande Hobo","Escopeta serrada"],["Cruel Huntsman's SM-69","Sniper"],["Swamp Bait Akulus","Revólver"],["Conspiracist Type 9","Submetralhadora"],["Hauners H-AT","Lendária"],["Crabshack VF5","Submetralhadora"],["Unpacked Comshot 12","Escopeta"],["Black Eagle M306 TMR","Rifle de precisão"],["Black Eagle Kalinga .50","Pistola pesada"],["Hellspawn Comshot 12","Escopeta de combate"],["Mercenary LMG 6","Metralhadora"],["Quarter Mile ES9","Pistola"],["La Polilla Negra KZ-59","Fuzil"],["Drug Mule KZ-59","Fuzil"],["Gutterball Moreland 850","Escopeta pump"]];
const RN={lummox:"Lummox",gellhorn:"Port Gellhorn",norte:"Interior norte",pantano:"Hamlet / Grassrivers",vicedale:"Vice-Dale",vicecity:"Vice City",beach:"Vice Beach",keys:"Keys"};
S.i=S.i||{};S.ic=S.ic||0;
function drawI(){const k=S.ic,x=IS[k];
 document.getElementById("iCh").textContent="CAPÍTULO "+x.c;document.getElementById("iT").textContent=x.t;document.getElementById("iN").textContent=(k+1)+"/"+IS.length;
 document.getElementById("iDots").innerHTML=IS.map((_,j)=>`<i data-is="${j}" class="${j===k?"c":S.i[j]?"d":""}"></i>`).join("");
 document.getElementById("iD").innerHTML=x.d;document.getElementById("iL").innerHTML=x.l.map(l=>`<span class="lt ${l[0]}">${l[0]==="w"?"🔫 ":l[0]==="m"?"💰 ":l[0]==="a"?"⚠ ":"✦ "}${l[1]}</span>`).join("");
 document.querySelectorAll(".ir").forEach(g=>g.classList.toggle("on",x.r.includes(g.dataset.r)));
 document.getElementById("iWhere").textContent=x.w?"📍 "+x.w:x.r.length?"📍 "+x.r.map(r=>RN[r]).join(" · "):"📍 Pela história";
 document.getElementById("iChk").checked=!!S.i[k];
 document.getElementById("iPrev").disabled=k===0;document.getElementById("iNext").textContent=k===IS.length-1?"Ir para a Rota →":"Próximo →";
 const cash=Math.max(0,IS.reduce((a,s,j)=>a+(S.i[j]&&s.m?s.m:0),0));document.getElementById("iCash").textContent="$"+cash.toLocaleString("pt-BR");
 const got=new Set(IS.flatMap((s,j)=>S.i[j]&&s.g?s.g:[]));
 document.getElementById("iArsN").textContent=got.size+"/"+GUNS.length;document.getElementById("iArs").innerHTML=GUNS.map(g=>`<div class="gun ${got.has(g[0])?"got":""}"><b>${got.has(g[0])?"✓ ":"🔒 "}${g[0]}</b><span>${g[1]}</span></div>`).join("");}
document.getElementById("iPrev").onclick=()=>{if(S.ic>0){S.ic--;save();drawI()}};
document.getElementById("iNext").onclick=()=>{if(S.ic<IS.length-1){S.ic++;save();drawI();window.scrollTo({top:0,behavior:"smooth"})}else document.querySelector('[data-v="rota"]').click()};
document.getElementById("iChk").onchange=e=>{S.i[S.ic]=e.target.checked;save();if(e.target.checked&&S.ic<IS.length-1){setTimeout(()=>{S.ic++;save();drawI()},350)}drawI()};
document.getElementById("iDots").onclick=e=>{if(e.target.dataset.is){S.ic=+e.target.dataset.is;save();drawI()}};
drawI();

document.getElementById("spoil").onclick=e=>{document.getElementById("spoilTxt").classList.remove("hidden");e.target.remove()};
function drawLive(){const x=IS[S.ic];document.getElementById("lCh").textContent="CAPÍTULO "+x.c+" · "+(x.w||(x.r.length?x.r.map(r=>RN[r]).join(" · "):"Pela história"));
document.getElementById("lT").textContent=x.t;document.getElementById("lD").innerHTML=x.d;document.getElementById("lL").innerHTML=document.getElementById("iL").innerHTML;
document.getElementById("lN").textContent="Passo "+(S.ic+1)+"/"+IS.length;document.getElementById("lA").textContent="🔫 "+document.getElementById("iArsN").textContent;
document.getElementById("lF").textContent=S.i[S.ic]?"✓ Feito (desfazer)":"✓ Feito";}
const L=document.getElementById("live");
document.getElementById("liveBtn").onclick=()=>{L.classList.remove("hidden");drawLive()};
document.getElementById("liveX").onclick=()=>L.classList.add("hidden");
document.getElementById("lP").onclick=()=>{if(S.ic>0){S.ic--;save();drawI();drawLive()}};
document.getElementById("lF").onclick=()=>{const was=S.i[S.ic];S.i[S.ic]=!was;if(!was&&S.ic<IS.length-1)S.ic++;save();drawI();drawLive()};

const BASE=()=>(window.R100&&R100.REG)||'<rect width="1000" height="1000" fill="#081a2a"/>';
const CEN={lummox:[502,152],gellhorn:[322,351],norte:[513,336],pantano:[430,730],vicedale:[580,520],vicecity:[625,545],beach:[768,505],keys:[500,880]};
const TM=[20,15,20,30,20,10,15,15,20,15,20,10,20,25,30,40,15,20,10,25,30,40,20,60,15];
function cen(x){return x.w&&x.w.startsWith("Griffin")?[420,270]:x.r.length?CEN[x.r[0]]:null}
function pos(x,j,u){u=u||1;const c=cen(x);if(!c)return null;const grp=IS.map((y,i)=>[i,cen(y)]).filter(([i,cc])=>cc&&cc[0]===c[0]&&cc[1]===c[1]).map(([i])=>i),n=grp.length,k=grp.indexOf(j);
 if(n<2)return c;const rad=Math.max(24*u,n*31*u/(2*Math.PI)),an=-Math.PI/2+2*Math.PI*k/n;
 return[Math.min(970,Math.max(30,c[0]+Math.cos(an)*rad)),Math.min(970,Math.max(30,c[1]+Math.sin(an)*rad))]}
function drawRoute(){const W=(document.getElementById("rmap").getBoundingClientRect().width||600),u=Math.max(1,1000/W*.62);const pts=IS.map((x,j)=>[j,pos(x,j,u)]).filter(p=>p[1]);
 let h=BASE()+`<polyline points="${pts.map(p=>p[1].join(",")).join(" ")}" fill="none" stroke="#ffd35a" stroke-width="4" stroke-dasharray="10 8" opacity=".85"/>`;
 h+=pts.map(([j,[x,y]])=>{const c=j===S.ic?"#ff3d9a":S.i[j]?"#22e3cf":"#6b5a85";return `<g class="pin" data-pin="${j}" role="button" tabindex="0" aria-label="Passo ${j+1}"><circle cx="${x}" cy="${y}" r="${Math.max(27*u,22*u*1000/Math.max(1,document.getElementById("rmap").getBoundingClientRect().width||1000))}" fill="transparent"/><circle cx="${x}" cy="${y}" r="${14*u}" fill="${c}" stroke="#0b0710" stroke-width="${3*u}"/><text x="${x}" y="${y+5*u}" style="font:700 ${14*u}px Inter;fill:#fff;text-anchor:middle;pointer-events:none">${j+1}</text></g>`}).join("");
 document.getElementById("rmap").innerHTML=h;}
document.getElementById("rmap").onclick=e=>{const g=e.target.closest(".pin");if(g){S.ic=+g.dataset.pin;save();drawI();document.querySelector('[data-v="inicio"]').click()}};document.getElementById("rmap").onkeydown=e=>{if((e.key==="Enter"||e.key===" ")&&e.target.closest(".pin")){e.preventDefault();document.getElementById("rmap").onclick(e)}};
// time on header
const _dI=drawI;drawI=function(){_dI();const left=IS.reduce((a,_,j)=>a+(S.i[j]?0:(TM[j]||15)),0);
 document.getElementById("iN").innerHTML=(S.ic+1)+"/"+IS.length+`<div class="tm">⏱ ~${TM[S.ic]||15} min · faltam ~${String(Math.round(left/60*10)/10).replace(".",",")} h</div>`;drawRoute();
 const ts=S.ts||{};if(S.i[S.ic]&&!ts[S.ic]){ts[S.ic]=Date.now();S.ts=ts;save()}};
// search
const strip=h=>h.replace(/<[^>]+>/g," ").replace(/\s+/g," ");
const norm=t=>t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
document.getElementById("q").oninput=e=>{const q=norm(e.target.value.trim()),R=document.getElementById("qres");if(q.length<2){R.classList.add("hidden");return}
 const hits=[];IS.forEach((x,j)=>{const t=x.t+" "+strip(x.d)+" "+x.l.map(l=>l[1]).join(" ")+" "+(x.w||"")+" "+x.r.map(r=>RN[r]).join(" ");if(casa(q,t))hits.push(`<div class="qr" data-go="${j}"><b>Passo ${j+1}: ${x.t}</b><small>Cap. ${x.c} · ${x.l.map(l=>l[1]).join(" · ")}</small></div>`)});
 document.querySelectorAll("#eggs .egg").forEach(eg=>{if(casa(q,eg.textContent))hits.push(`<div class="qr" data-egg="1"><b>🥚 ${eg.querySelector("b").textContent}</b><small>${eg.querySelector(".eh span").textContent}</small></div>`)});
 R.innerHTML=hits.length?hits.join(""):'<div class="mut">Nada encontrado.</div>';R.classList.remove("hidden")};
document.getElementById("qres").onclick=e=>{const r=e.target.closest(".qr");if(!r)return;document.getElementById("q").value="";document.getElementById("qres").classList.add("hidden");
 if(r.dataset.egg)document.querySelector('[data-v="eggs"]').click();else{S.ic=+r.dataset.go;save();drawI()}};
// session summary
document.getElementById("sumBtn").onclick=()=>{const el=document.getElementById("sum");if(!el.classList.contains("hidden")){el.classList.add("hidden");return}
 const ts=S.ts||{},since=Date.now()-12*3600e3,done=Object.keys(ts).filter(j=>ts[j]>since&&S.i[j]).map(Number).sort((a,b)=>a-b);
 const guns=done.flatMap(j=>IS[j].g||[]),cash=done.reduce((a,j)=>a+(IS[j].m||0),0);
 const nx=IS.findIndex((_,j)=>!S.i[j]);
 const txt=done.length?`🎮 GTA 6 · Sessão de hoje\n\n✅ O que fizemos:\n${done.map(j=>`• ${IS[j].t}${IS[j].w?" ("+IS[j].w+")":IS[j].r.length?" ("+IS[j].r.map(r=>RN[r]).join(", ")+")":""}`).join("\n")}\n\n🔫 Armas lendárias: ${guns.length?guns.join(", "):"nenhuma"}\n💰 Grana estimada: ~$${Math.max(0,cash).toLocaleString("pt-BR")}\n\n⏭ Próxima live: ${nx<0?"pós-história e 100%":IS[nx].t}`:"";
 el.innerHTML=`<h3>📝 Resumo da sessão (últimas 12 h)</h3>`+(done.length?`<div class="mut" style="margin:4px 0 8px">Pronto para usar como roteiro, descrição ou título do vídeo.</div><textarea class="sc" id="scT">${txt}</textarea><button class="go" id="cp" style="margin-top:8px">Copiar</button>`:'<div class="mut">Marque passos como feitos e o resumo aparece aqui.</div>');
 el.classList.remove("hidden");const cp=document.getElementById("cp");if(cp)cp.onclick=()=>{const t=document.getElementById("scT");t.select();try{navigator.clipboard.writeText(t.value).then(()=>cp.textContent="Copiado ✓",()=>{document.execCommand("copy");cp.textContent="Copiado ✓"})}catch(e){document.execCommand("copy");cp.textContent="Copiado ✓"}}};
drawI();
document.querySelectorAll("[data-db]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-db]").forEach(x=>x.classList.toggle("on",x===b));document.querySelectorAll(".dbp").forEach(p=>p.classList.toggle("hidden",p.id!=="db-"+b.dataset.db))});
document.getElementById("dbq").oninput=e=>{const q=norm(e.target.value.trim());document.querySelectorAll("#db details.cset").forEach(d=>d.open=false);document.querySelectorAll("#db [data-s]").forEach(r=>{const m=!q||casa(q,r.dataset.s);r.style.display=m?"":"none";if(q&&m){const d=r.closest("details");if(d)d.open=true}});
 const hint=document.getElementById("dbqHint");if(!q){hint.textContent=""}else{const vis=[...document.querySelectorAll("#db .dbp:not(.hidden) [data-s]")].filter(r=>r.style.display!=="none").length;const out=[...document.querySelectorAll("#db .dbp.hidden [data-s]")].filter(r=>r.style.display!=="none").length;hint.textContent=vis?`${vis} resultado(s) nesta categoria${out?` · mais ${out} em outras categorias (troque na aba acima)`:""}`:out?`Nada nesta categoria · ${out} resultado(s) em outras categorias (troque na aba acima)`:"Nada encontrado."}};
document.getElementById("db").addEventListener("click",e=>{const c=e.target.closest(".cc");if(!c)return;try{navigator.clipboard.writeText(c.textContent);const o=c.textContent;c.textContent="copiado ✓";setTimeout(()=>c.textContent=o,900)}catch(err){}});

S.t=S.t||{};let tF="all",tH=0;
function drawT(){const all=document.querySelectorAll("#ordem [data-t]");let d=0;all.forEach(i=>{const on=!!S.t[i.dataset.t];i.checked=on;if(on)d++;const l=i.closest(".tl");l.classList.toggle("d",on);l.style.display=((tF==="all"||l.dataset.tt===tF)&&!(tH&&on))?"":"none"});
 document.getElementById("tCount").textContent=fmtN(d)+" de "+fmtN(all.length)+" feitos";
 const nx=[...all].find(i=>!S.t[i.dataset.t]);}
document.getElementById("ordem").addEventListener("change",e=>{const k=e.target.dataset.t;if(k!==undefined){S.t[k]=e.target.checked;save();drawT()}});
document.querySelectorAll("#ordem [data-f]").forEach(b=>b.onclick=()=>{if(b.dataset.f==="hide"){tH=!tH;b.classList.toggle("on",tH);b.textContent=tH?"Mostrar feitos":"Ocultar feitos"}else{tF=b.dataset.f;document.querySelectorAll("#ordem [data-f]:not([data-f=hide])").forEach(x=>x.classList.toggle("on",x===b))}drawT()});
drawT();

S.c=S.c||{};
function drawC(){const a=document.querySelectorAll("#db [data-c]");let d=0;a.forEach(i=>{i.checked=!!S.c[i.dataset.c];if(i.checked)d++;i.closest(".tl").classList.toggle("d",i.checked)});
 const cnt=p=>{const x=[...document.querySelectorAll(`#db [data-c^="${p}"]`)];return x.filter(i=>i.checked).length+"/"+x.length};
 document.querySelectorAll("[data-cs]").forEach(e=>{e.textContent=cnt("cd"+e.dataset.cs+"_")});document.getElementById("dbCount").textContent=`Todos os capítulos (lista completa do jogo) · 🃏 ${cnt("cd")} · 🦩 ${cnt("fl")} · ⌚ ${cnt("wt")} · 🧘 ${cnt("md")} · 📚 ${cnt("bk")} · 🌊 ${cnt("uw")} · 🏺 ${cnt("ks")} · 📸 ${cnt("wk")} · 💈 ${cnt("st")} · 🦹 ${cnt("go")} op · ${cnt("bn")} bancos · ${cnt("pd")} payday · 🚁 ${cnt("dr")}`}
document.getElementById("db").addEventListener("change",e=>{const k=e.target.dataset.c;if(k){S.c[k]=e.target.checked;save();drawC()}});
drawC();
all();regInfo(null);

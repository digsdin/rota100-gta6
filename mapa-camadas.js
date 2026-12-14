/* Camadas do mapa vindas do Open GTA 6 Map (dados CC BY 4.0).
   - 7 camadas viram itens do app (contam no % principal, com peso PESO_CAMADAS do total).
   - Loot, eventos e veículos: só no mapa, desligados, carregam ao ligar; não contam no %.
   - Antissopoiler: cada ponto herda o capítulo do bairro mais próximo.
   Carrega depois de dados/camadas.js e antes de mapa2.js. */
(()=>{
const R=window.R100,P=window.PONTOS;if(!R||!P||!window.CAMADAS)return;
const PESO_CAMADAS=15; /* % do total que as camadas valem; o resto continua sendo o 100% do jogo */
Object.assign(R.CATS,{mt:["☄️","Meteoritos"],pk:["📦","Pacotes escondidos"],sc:["🧰","SCOOP"],sj:["🏍️","Saltos"],sa:["🎨","Arte de rua"],sf:["🗄️","Cofres"],lj:["🛍️","Lojas"],lt:["🎁","Loot"],ev:["❗","Eventos"],vh:["🚙","Veículos"]});
const vira=(a,extra)=>({id:a[0],src:"x",cat:a[1],nome:a[2],x:a[3],y:a[4],cap:a[5],bairro:a[6],txt:a[7]?a[7]+" (descrição da fonte, em inglês)":"",pf:"opengta6map",pc:"exata",pfid:a[0].slice(2),camada:extra?2:1});
window.CAMADAS.forEach(a=>P.push(vira(a,false)));
const CAM=new Set(["mt","pk","sc","sj","sa","sf","lj"]),EXT=new Set(["lt","ev","vh"]);
R.camadas={CAM,EXT};
/* % principal: camadas entram com PESO_CAMADAS */
window.R100Extra=()=>{const L=P.filter(p=>p.camada===1);return[L.filter(R.isDone).length,L.length,PESO_CAMADAS]};
/* padrão do mapa: as 7 camadas ligadas (inclui cofres e lojas); loot, eventos e veículos desligados (só uma vez, respeita o que a pessoa mudar depois) */
S.m2=S.m2||{};S.m2.off=S.m2.off||{};if(!S.m2.camIni){["lt","ev","vh"].forEach(c=>S.m2.off[c]=1);S.m2.camIni=1;S.m2.camIni2=1;save()}else if(!S.m2.camIni2){delete S.m2.off.sf;delete S.m2.off.lj;S.m2.camIni2=1;save()} /* migração única: cofres/lojas nasceram desligados; agora ligam, e quem desligar depois é respeitado */
/* camadas extras: carregam sob demanda */
let extraOk=false,carregando=null;
R.carregaExtra=()=>{if(extraOk)return Promise.resolve();if(carregando)return carregando;
 carregando=new Promise((ok,no)=>{const s=document.createElement("script");s.src="dados/camadas-extra.js?v=1";s.onload=()=>{(window.CAMADAS_EXTRA||[]).forEach(a=>P.push(vira(a,true)));extraOk=true;ok()};s.onerror=()=>{carregando=null;no()};document.head.appendChild(s)});return carregando};
/* chips das camadas extras aparecem mesmo antes de carregar */
const extraChips=()=>{const el=document.getElementById("m2chips");if(!el||extraOk&&el.querySelector('[data-cat="lt"]'))return;
 [...EXT].forEach(c=>{if(el.querySelector(`[data-cat="${c}"],[data-ext="${c}"]`))return;const k=R.CATS[c];
  el.insertAdjacentHTML("beforeend",`<button type="button" class="m2chip ext" data-ext="${c}" aria-pressed="false"><i aria-hidden="true">${k[0]}</i>${k[1]} <small>ligar · opcional</small></button>`)})};
document.addEventListener("click",async e=>{const b=e.target.closest("[data-ext]");if(!b)return;e.stopImmediatePropagation();const c=b.dataset.ext;
 b.querySelector("small").textContent="carregando…";try{await R.carregaExtra();delete S.m2.off[c];save();R.m2&&R.m2()}catch(x){b.querySelector("small").textContent="sem internet"}},true);
new MutationObserver(extraChips).observe(document.body,{childList:true,subtree:true});
/* Garagem → mapa: modelo com spawn conhecido ganha "ver no mapa" */
const nzz=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const spN=window.SPAWNS||{},spK=Object.keys(spN);
R.spawnsDe=nome=>{const m=nzz(String(nome).replace(/\(\d{4}\)/,""));if(m.length<3)return 0;const re=new RegExp("(^| )"+m.replace(/ /g," ")+"( |$)");return spK.filter(k=>re.test(k)).reduce((a,k)=>a+spN[k],0)};
R.verSpawns=async nome=>{try{await R.carregaExtra()}catch(x){alert("Sem internet para carregar os pontos de veículos.");return}
 delete S.m2.off.vh;save();const busca=String(nome).replace(/\(\d{4}\)/,"").trim();
 if(R.m2busca)R.m2busca(busca);else{const b=document.querySelector('#side nav button[data-v="mapa2"]');if(b)b.click()}};
})();

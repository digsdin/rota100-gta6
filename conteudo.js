/* Sprint 3.3 — conteúdo que prende.
   1) Foto da comunidade na ficha (envio moderado; a foto do usuário continua com prioridade).
   2) Guia curto por missão (objetivo escondido até chegar nela, perdíveis do capítulo, troféu ligado).
   3) Garagem (catálogo GTA Wiki, marcar "tenho", filtro por classe, busca) — salva em S.gar (backup e sincronia).
   4) Troféus que se marcam sozinhos pelo progresso das missões.
   5) Aviso por cheat de que ele desliga troféus.
   Textos das missões e lista de veículos: adaptados de GTA Wiki (gta.wiki), CC BY-SA 4.0. Carrega ANTES de onda2.js. */
(()=>{
const R=window.R100,main=document.querySelector("main"),nav=document.querySelector("#side nav");
if(!R||!main||!nav||typeof S==="undefined")return;
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nz=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const SB="https://mdtpkqlhkcneoojkjdac.supabase.co",KEY="sb_publishable_YP2mxwU6-z2ZpTAK7qGXUQ_3mc1rFSN";
const WIKI='Resumo adaptado de <a href="https://gta.wiki/w/Missions_in_GTA_VI" target="_blank" rel="noopener">GTA Wiki</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt_BR" target="_blank" rel="noopener">CC BY-SA 4.0</a>';

/* ===== missões ===== */
const CHS=(typeof CH!=="undefined"?CH:[]).map(c=>String(c.m||"").split("|"));
const OBJ={
"prologue":"Lucia conversa com a conselheira da prisão sobre a prisão e uma possível soltura antecipada.",
"gone fishing":"Jason tira o Donnie de uma enrascada com os Kingfishers.",
"gear up":"Jason busca uma arma longa na Ammu-Nation.",
"just a scratch":"Jason leva o Ganado para o Joey consertar.",
"lab fees":"Jason cobra o aluguel de uma lojinha de presentes.",
"unwanted attention":"Jason e Cal recuperam um pagamento de um carro no pátio da polícia.",
"pipework":"Jason cobra um inquilino e ajuda num reparo da casa.",
"hey arnold":"Jason e Cal procuram um intermediário sumido do Brian.",
"island dreams":"Jason guia um mergulho para o Kenton.",
"feng shui":"Jason e Cal arrumam a casa para a chegada da Lucia.",
"coming home":"Jason leva a Lucia para comemorar com os amigos.",
"buck me":"Jason e Lucia tentam abrir uma conta conjunta.",
"clean up after donnie":"Jason recupera um pacote perdido nos Grassrivers.",
"down to earth":"Jason e Lucia fazem uma entrega de hidroavião e voltam a tempo.",
"clear skies":"Jason escolta um avião e para numa venda com motoqueiros.",
"day release":"Jason e Lucia saem com um grupo novo e recebem uma proposta.",
"swamped":"Jason acompanha Brian e Lori num acerto com os Kingfishers.",
"don gone":"Jason arruma o trailer do Donnie para parecer que ele foi embora.",
"recalibration":"Jason e Lucia levam o Cal para pescar.",
"tourist trap":"Jason e Lucia tentam pegar uma bolsa num armário do centro de visitantes.",
"home sweet home":"Lucia vai até a casa buscar o esconderijo do Jason.",
"discharge time":"Lucia encontra o Jason no hospital e os dois saem do prédio.",
"what s in the bag":"Jason e Lucia examinam a bolsa.",
"ambulance chaser":"Lucia lida com uma gangue que quer a ambulância.",
"just moved in":"Lucia compra suprimentos num posto perto do motel.",
"girls trip":"Lucia procura remédio para o Jason com contatos locais.",
"moses":"Lucia conhece um mecânico que compra carros sem rastreio.",
"daily driver":"Lucia rouba um Canis Crawler para o Moses.",
"slam dunk":"Lucia e Dunk vão atrás de remédio de um médico.",
"breakfast run":"Jason e Lucia assaltam um restaurante.",
"coffee break":"Jason e Lucia planejam um golpe maior no Kelly County.",
"afternoon delight":"Jason e Lucia assaltam o Delights Cabaret.",
"thrillbillies":"Primeira tarefa para o Billy.",
"twist wrist smash grab":"Tarefa do Billy com moto e roubo rápido.",
"checking out":"Jason e Lucia deixam o motel e partem para Vice City.",
"welcome to vice city":"Jason e Lucia se instalam num apartamento em Vice City.",
"dealer s choice":"Jason faz uma entrega para o Boobie em Crosstown.",
"meet the heders":"Jantar com Brian e Lori, que passam um contato.",
"dubious provenance":"Jason e Lucia visitam um antiquário em Capri.",
"mami knows best":"Lucia ajuda a Mia com um imóvel abandonado.",
"south leonida real estate":"Lucia e Mia ajudam uma gangue a achar uma sede nova.",
"tyrone":"Jason pede mais trabalho ao Tyrone.",
"here kitty kitty":"Jason procura o Charles.",
"car service":"Lucia rouba um carro como teste para o Raul.",
"top billing":"Jason e Lucia vão a um show e procuram a Roxy depois.",
"boobie time":"Jason dirige para o Boobie enquanto ele faz cobranças.",
"first impressions":"Jason e Lucia conhecem o Raul e fogem da polícia.",
"caught slipping":"Jason e Lucia perseguem ladrões no apartamento.",
"crosstown traffic":"Jason e Lucia tomam um barco com carga no Vice River.",
"credit check":"Jason e Lucia treinam em bancos pequenos.",
"sinfreontera national bank":"Jason e Lucia estudam o banco e localizam uma especialista.",
"sinfrontera national bank":"Jason e Lucia estudam o banco e localizam uma especialista.",
"security expert":"Jason e Lucia tiram a Nicole da escolta.",
"ride or die":"Jason ajuda o Dre'Quan a roubar um carro e fugir.",
"company property":"Descarga de armas e fuga da polícia.",
"the missing link":"Lucia e Andrea levam um contato até Vice City.",
"safe word":"Jason e Lucia roubam um cofre de uma mansão.",
"cooties":"Lucia ajuda a gravar um clipe.",
"bricked up":"Jason e Lucia buscam uma carga em Rockridge.",
"hidden charges":"Jason e Lucia instalam explosivos em torres de celular.",
"the cartel heist":"O grande golpe no banco com a equipe do Raul.",
"ocean beach":"Jason e Lucia se mudam para uma suíte de hotel.",
"another life":"Lucia relembra a manhã antes da prisão.",
"company cars":"Jason e Lucia buscam carros de luxo numa concessionária.",
"lawyer up":"Encontro com o advogado Abe Gonzalez.",
"party hard":"Jason e Lucia fazem a segurança de uma festa.",
"heavy lifting":"Jason e Lucia levam o drive ao Raul e seguem uma equipe rival.",
"photo shoot":"Jason e Lucia ajudam o Dre'Quan num ensaio de fotos.",
"making gainz":"Lucia treina numa academia para se aproximar de um grupo rival.",
"watch it":"Jason e Dre'Quan conversam com o dono de uma boate.",
"cash injections":"Lucia ajuda o Nate num esquema de vendas em Ocean Beach.",
"amateur hour":"Lucia ajuda o Cisco a cobrar uma dívida.",
"dirty work":"Jason se passa por cliente para atrapalhar uma rival.",
"too much baggage":"Jason trabalha como carregador de malas e instala escutas.",
"adventures in babysitting":"Jason faz a segurança de uma estrela numa boate.",
"fresh evidence":"Jason e Dre'Quan pegam material comprometedor numa mansão.",
"child s play":"Jason e Lucia fazem um resgate numa fábrica de cimento.",
"headliners":"Jason e Lucia garantem o show principal.",
"close surveillance":"Jason e Karim seguem um alvo e pressionam um gerente do aeroporto.",
"delivery method":"Jason invade uma rede para liberar a credencial da Lucia.",
"team building":"Lucia vai a um clube de luta clandestino.",
"fully catered":"Jason e Lucia roubam um caminhão de bufê.",
"vcia takedown":"O golpe no aeroporto.",
"sunset":"Jason e Lucia vão até a casa-barco do Raul.",
"starting from zero":"Jason e Lucia recuperam o drive e conhecem um magnata.",
"bird in the hand":"Jason e Lucia ajudam a recuperar uma carga apreendida.",
"taking liberties":"Jason e Lucia interceptam um carregamento rival.",
"vc baby":"Jason e Lucia ajudam numa emergência na cobertura.",
"doggie bag":"Lucia ajuda a pegar um cão farejador.",
"operation savage glory":"Jason e Lucia destroem o carregamento rival.",
"protective custody":"Jason e Lucia precisam sobreviver sob custódia.",
"the end of the road":"Missão final."};
const TRM={"gone fishing":"Just Like Paradise","breakfast run":"Trust","the cartel heist":"Break the Bank","child s play":"Family Matters","headliners":"DWNFALL","vcia takedown":"Hi-Jacked","operation savage glory":"Snow Storm"};
const done=(ci,mi)=>!!S.m[ci+"-"+mi];
/* perdível → missão: "ultima" = última chance antes de o local sumir; "abre" = fica disponível a partir dela. Tirado do texto de cada item. */
R.perdMissao={md0:["Down to Earth","abre"],t5:["Down to Earth","abre"],t0:["Home Sweet Home","ultima"],t1:["Home Sweet Home","ultima"],t2:["Home Sweet Home","ultima"],t3:["Home Sweet Home","ultima"],t4:["Home Sweet Home","ultima"],
 cd12_12:["Checking Out","ultima"],t25:["Checking Out","ultima"],t26:["Checking Out","ultima"],t27:["Checking Out","ultima"],t45:["The Cartel Heist","ultima"],t46:["The Cartel Heist","ultima"],t76:["The End of the Road","ultima"]};
function nextOf(ci){const L=CHS[ci]||[];for(let i=0;i<L.length;i++)if(!done(ci,i))return i;return -1}
function nextAny(){for(let c=0;c<CHS.length;c++){const i=nextOf(c);if(i>=0)return[c,i]}return null}
function find(name){const k=nz(name);for(let c=0;c<CHS.length;c++){const i=CHS[c].findIndex(n=>nz(n)===k);if(i>=0)return[c,i]}return null}

const dlg=document.createElement("dialog");dlg.id="mgGuia";dlg.className="mgGuia";dlg.setAttribute("aria-labelledby","mgGT");main.appendChild(dlg);
function guia(ci,mi){
 const n=CHS[ci][mi],k=nz(n),na=nextAny(),liberado=done(ci,mi)||(na&&na[0]===ci&&na[1]===mi)||S.spAll;
 const tips=(CH[ci].t||[]).map(t=>`<li>${t[1]}</li>`).join("");
 const doCap=(window.PONTOS||[]).filter(p=>p.perdivel&&(p.prazo||p.cap)===ci+1&&!R.isDone(p));
 const PM=R.perdMissao,ultima=mi===CHS[ci].length-1;
 const ligada=p=>{const v=PM[p.id];if(v){const j=CHS[ci].findIndex(m=>nz(m)===nz(v[0]));return j>=0?[j]:[]}const t=nz(p.nome+" "+(p.txt||""));return CHS[ci].map((m,j)=>[j,nz(m)]).filter(([j,m])=>m.length>4&&t.includes(m)).map(([j])=>j)};
 const perd=doCap.filter(p=>{const l=ligada(p);return l.length?l.includes(mi):ultima});
 const soltos=0;
 const tr=TRM[k];
 dlg.innerHTML=`<div class="mgH"><h3 id="mgGT">📖 ${hx(n)}</h3><button type="button" class="ghost" data-gx aria-label="Fechar guia">✕</button></div>
 <small>${hx(CH[ci].n)} · missão ${mi+1} de ${CHS[ci].length}${done(ci,mi)?" · ✅ feita":""}</small>
 <h4>Antes de começar</h4><ul>${tips||"<li>Sem avisos especiais neste capítulo.</li>"}${perd.length?`<li><b>⚠ ${perd.length} perdíve${perd.length>1?"is":"l"} desta missão</b> (perdível = some se você avançar a história sem pegar). Veja abaixo se é a última chance ou se ele abre aqui.</li>`:""}${!ultima&&soltos?`<li>${soltos} perdíve${soltos>1?"is":"l"} somem no fim do capítulo: pegue antes da última missão (estão no guia dela).</li>`:""}</ul>
 ${perd.length?`<div class="mgP">${perd.slice(0,6).map(p=>`<button type="button" class="ghost" data-gp="${hx(p.id)}">${hx(p.nome)}${PM[p.id]?` <small>· ${PM[p.id][1]==="abre"?"abre nesta missão":"última chance"}</small>`:""}</button>`).join("")}${perd.length>5?`<small>+${perd.length-5} no mapa (chip Perdíveis)</small>`:""}</div>`:""}
 <h4>Objetivo</h4><p class="${liberado?"":"fbBlur"}" data-gobj>${hx(OBJ[k]||"Sem resumo ainda.")}</p>${liberado?"":`<button type="button" class="ghost" data-gs>Mostrar objetivo (pode ter spoiler)</button>`}
 <h4>Recompensa</h4><p>${tr?`🏆 Troféu <b>${hx(tr)}</b>.`:"Sem fonte aberta confiável ainda."} Sabe algo? Use “Reportar erro” na ficha.</p>
 <small class="mgCr">${WIKI}</small>`;
 dlg.showModal();
}
dlg.addEventListener("click",e=>{
 if(e.target===dlg||e.target.closest("[data-gx]"))dlg.close();
 if(e.target.closest("[data-gs]")){dlg.querySelector("[data-gobj]").classList.remove("fbBlur");e.target.remove()}
 const p=e.target.closest("[data-gp]");if(p){dlg.close();R.ficha(R.byId(p.dataset.gp))}});
R.guiaMissao=(n)=>{const f=typeof n==="string"?find(n):n;if(f)guia(f[0],f[1])};

/* Rota: botão 📖 ao lado de cada missão (só quando a rota está aberta, como as notas) */
function rota(){const r=document.getElementById("rota");if(!r||!r.classList.contains("on"))return;
 r.querySelectorAll("input[data-m]").forEach(i=>{const l=i.closest("label");if(!l||l.nextElementSibling&&l.nextElementSibling.matches(".mgB"))return;
  const [c,m]=i.dataset.m.split("-").map(Number);if(!CHS[c]||!CHS[c][m])return;
  const b=document.createElement("button");b.type="button";b.className="ghost mgB";b.textContent="📖";b.setAttribute("aria-label","Guia da missão "+CHS[c][m]);b.onclick=()=>guia(c,m);l.after(b)})}
/* Hoje: próxima missão */
const FA="App de fã, não oficial. Sem vínculo com a Rockstar Games ou a Take-Two.";R.avisoFa=FA;
function hoje(){const h=document.getElementById("home");if(!h||!h.classList.contains("on"))return;
 if(!h.querySelector("#hBus")){const b=document.createElement("button");b.type="button";b.id="hBus";b.className="hBus";b.innerHTML='🔍 <span>Buscar no app: item, missão, bairro…</span>';b.onclick=()=>R.abrirBusca&&R.abrirBusca();h.prepend(b)}
 if(!h.querySelector("#hFa")){const a=document.createElement("p");a.id="hFa";a.className="fanW";a.textContent="ℹ️ "+FA;h.querySelector("#hBus").after(a)}
 if(h.querySelector("#hMis"))return;const na=nextAny();if(!na)return;
 const d=document.createElement("div");d.className="card";d.id="hMis";
 d.innerHTML=`<b>📖 Próxima missão: ${hx(CHS[na[0]][na[1]])}</b><small>${hx(CH[na[0]].n)}</small><button type="button" class="ghost">Ver guia antes de começar</button>`;
 d.querySelector("button").onclick=()=>guia(na[0],na[1]);const f=h.querySelector(".card");if(f)f.after(d);else h.appendChild(d)}
/* Ficha: guia da missão atual do capítulo do item + foto da comunidade + enviar foto */
const fi=document.getElementById("ficha");
function ficha(){if(!fi||!fi.classList.contains("on"))return;const p=R.byId(fi.dataset.pid);if(!p)return;
 const act=fi.querySelector(".cAct");if(!act||fi.querySelector(".fcX"))return;
 const box=document.createElement("div");box.className="fcX";const na=nextAny(),ci=na?na[0]:0,mi=na?na[1]:-1;
 box.innerHTML=`${na?`<button type="button" class="ghost" data-fg>📖 Guia da missão atual: ${hx(CHS[ci][mi])}</button>`:""}<div data-fcom></div><button type="button" class="ghost" data-fup>📷 Enviar print para a comunidade</button>`;
 act.after(box);box.querySelector("[data-fg]")?.addEventListener("click",()=>guia(ci,mi));
 box.querySelector("[data-fup]").addEventListener("click",()=>envio(p));
 comFoto(p,box.querySelector("[data-fcom]"))}
const cache={};
/* status do print que EU enviei (sem conta: o app lembra o nome do arquivo) */
async function statusEnvio(p){const L=(S.envios||[]).filter(e=>e.p===p.id);if(!L.length)return"";const e=L[L.length-1];
 let st=null;try{const r=await fetch(`${SB}/rest/v1/moderacao?select=status,motivo&arquivo=eq.${encodeURIComponent(e.a)}`,{headers:{apikey:KEY}});const j=r.ok?await r.json():[];st=j[0]||null}catch(x){return`<p class="fcNo">📷 Seu print está na fila. Sem internet agora para ver o status.</p>`}
 if(!st)return`<p class="fcNo">📷 Seu print está na fila da moderação. Valeu por ajudar!</p>`;
 if(st.status==="aprovado")return`<p class="fcNo">📷 Seu print foi aprovado e já aparece aqui para todo mundo. Valeu!</p>`;
 return`<p class="fcNo">📷 Seu print não entrou${st.motivo?`: ${hx(st.motivo)}`:"."} Pode mandar outro seguindo as regras.</p>`}
async function comFoto(p,el){
 if(fi.querySelector(".fbWrap img,.fotoU img,[data-ufoto] img"))return; // foto do usuário tem prioridade
 if(!(p.id in cache)){cache[p.id]=null;try{const r=await fetch(`${SB}/rest/v1/fotos_comunidade?select=arquivo,credito&aprovada=eq.true&ponto_id=eq.${encodeURIComponent(p.id)}&limit=1`,{headers:{apikey:KEY}});const j=r.ok?await r.json():[];cache[p.id]=j[0]||null}catch(e){}}
 const f=cache[p.id];if(!el.isConnected)return;const meu=await statusEnvio(p);
 if(!f){const og=(window.FOTOS_OGM||[]).includes(p.id);
  if(og){el.innerHTML=(meu||"")+`<figure class="fcCom"><img loading="lazy" decoding="async" width="480" height="270" alt="Print do jogo mostrando o local: ${hx(p.nome)}" src="fotos/ogm/${encodeURIComponent(p.id)}.webp" class="${(S.fLvl||"destino")==="resposta"?"":"fbBlur"}"><figcaption>📷 Foto: <a href="https://github.com/fbritoferreira/gta6" target="_blank" rel="noopener">Open GTA 6 Map (fbritoferreira)</a>, <a href="https://creativecommons.org/licenses/by/4.0/deed.pt_BR" target="_blank" rel="noopener">CC BY 4.0</a> · print do jogo © Rockstar Games · redimensionada · toque para revelar</figcaption></figure>`;el.querySelector("img").onclick=e=>e.target.classList.remove("fbBlur");return}
  el.innerHTML=(meu||"");return}
 el.innerHTML=`<figure class="fcCom"><img loading="lazy" decoding="async" alt="Print da comunidade: ${hx(p.nome)}" src="${SB}/storage/v1/object/public/fotos/${encodeURI(f.arquivo)}" class="${(S.fLvl||"destino")==="resposta"?"":"fbBlur"}"><figcaption>📷 ${hx(f.credito)} · toque para revelar</figcaption></figure>`;
 el.querySelector("img").onclick=e=>e.target.classList.remove("fbBlur")}
const dE=document.createElement("dialog");dE.className="mgGuia";dE.id="envDlg";dE.setAttribute("aria-labelledby","envT");main.appendChild(dE);
function envio(p){let arq=null;
 dE.innerHTML=`<div class="mgH"><h3 id="envT">📷 Enviar print</h3><button type="button" class="ghost" data-ex aria-label="Fechar">✕</button></div>
 <small>Item: <b>${hx(p.nome)}</b></small>
 <h4>Regras</h4><ul><li>Print seu, tirado no seu jogo. Nada de imagem de site, vídeo ou guia de outra pessoa.</li><li>Mostre o local do item. Sem dados pessoais, nomes de conta ou conteúdo ofensivo.</li><li>JPG, PNG ou WebP até 2 MB.</li><li>Todo print passa por moderação antes de aparecer para os outros. Pode levar alguns dias.</li></ul>
 <label class="envF go"><input type="file" accept="image/jpeg,image/png,image/webp" data-ef class="sr"> <span>📁 Escolher imagem do aparelho</span></label><div data-ep></div>
 <label class="ms tl"><input type="checkbox" data-ec><span><small>Confirmo que o print é meu e autorizo o Rota 100% a exibi-lo no app e nas páginas de compartilhamento, com o crédito “Comunidade Rota 100%”. Posso pedir a remoção pelo “Reportar erro”.</small></span></label>
 <div class="fact"><button type="button" class="go" data-es>Enviar para moderação</button></div><p class="mut" role="status" data-em></p>`;
 const msg=t=>dE.querySelector("[data-em]").textContent=t;
 dE.querySelector("[data-ef]").onchange=e=>{arq=e.target.files[0]||null;const pv=dE.querySelector("[data-ep]");pv.innerHTML="";if(!arq){msg("Nenhuma imagem escolhida.");return}
  if(!/^image\/(jpeg|png|webp)$/.test(arq.type)){msg("Formato não aceito. Use JPG, PNG ou WebP.");arq=null;return}
  if(arq.size>2097152){msg("Imagem acima de 2 MB. Reduza e escolha de novo.");arq=null;return}
  const u=URL.createObjectURL(arq);pv.innerHTML=`<img src="${u}" alt="Prévia do print escolhido" class="envPv">`;msg("Imagem pronta. Marque a autorização e envie.")};
 dE.querySelector("[data-ex]").onclick=()=>dE.close();
 dE.querySelector("[data-es]").onclick=async e=>{if(!arq){msg("Escolha uma imagem antes de enviar.");return}if(!dE.querySelector("[data-ec]").checked){msg("Marque a autorização para enviar.");return}
  if(!navigator.onLine){msg("Você está sem internet. Tente de novo quando voltar a conexão.");return}
  e.target.disabled=true;msg("Enviando…");
  const ext=(arq.type.split("/")[1]||"jpg").replace("jpeg","jpg"),nome=`pendentes/${p.id}/${Date.now()}-${Math.random().toString(36).slice(2,8)}.${ext}`;
  try{const r=await fetch(`${SB}/storage/v1/object/envios/${nome}`,{method:"POST",headers:{apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":arq.type},body:arq});
   if(r.ok){S.envios=S.envios||[];S.envios.push({p:p.id,a:nome,t:Date.now()});save();dE.querySelector(".fact").innerHTML='<button type="button" class="go" data-ex2>Fechar</button>';dE.querySelector("[data-ex2]").onclick=()=>dE.close();msg("Recebido! Seu print entrou na fila de moderação. Quando for aprovado, aparece na ficha para todo mundo.")}
   else{e.target.disabled=false;msg("O servidor não respondeu e seu print não foi enviado. Tente de novo em alguns minutos.")}}catch(x){e.target.disabled=false;msg("Sem conexão: seu print não foi enviado. Confira a internet e toque em enviar de novo.")}};
 dE.showModal()}
if(fi)new MutationObserver(()=>ficha()).observe(fi,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
new MutationObserver(()=>{rota();hoje()}).observe(main,{attributes:true,subtree:true,attributeFilter:["class"]});
{const r=document.getElementById("rota");if(r)new MutationObserver(()=>{if(!rota.t)rota.t=setTimeout(()=>{rota.t=0;rota()},60)}).observe(r,{childList:true,subtree:true})}
window.addEventListener("load",()=>{const h=document.getElementById("home");if(h)new MutationObserver(()=>hoje()).observe(h,{childList:true});hoje()});

/* ===== changelog: ao abrir uma versão nova, mostra o que mudou desde a última vista (a partir das Novidades) ===== */
addEventListener("load",()=>setTimeout(()=>{const N=R.newsAll||[],v=R.versao;if(!v||!N.length)return;const vis=S.verVista;S.verVista=v;save();
 if(!vis||vis===v)return;const num=t=>{const m=String(t).match(/v0\.(\d+)\.0/);return m?+m[1]:0},de=num("v"+vis.replace(/^v/,"")),novos=N.filter(n=>num(n[1])>de);if(!novos.length)return;
 const d=document.createElement("dialog");d.className="mgGuia";d.setAttribute("aria-labelledby","clT");
 d.innerHTML=`<div class="mgH"><h3 id="clT">🆕 O que mudou</h3><button type="button" class="ghost" data-cx aria-label="Fechar">✕</button></div>${novos.slice(0,4).map(n=>`<h4>${hx(n[1])}</h4><ul>${n[2].map(i=>`<li>${hx(i)}</li>`).join("")}</ul>`).join("")}<div class="fact"><button type="button" class="go" data-cx>Entendi</button><button type="button" class="ghost" data-call>Ver todas as novidades</button></div>`;
 main.appendChild(d);d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-cx]"))d.close();if(e.target.closest("[data-call]")){d.close();const b=document.querySelector('#side nav button[data-v="novidades"]');if(b)b.click()}});
 if(!document.querySelector("#onb.on"))d.showModal()},1500));

/* ===== busca global também acha missões (troféus e cheats: R.buscaTC, definido mais abaixo) ===== */
R.buscaExtra=q=>{if(!window.casa)return{html:"",n:0,ocultas:0};let ocultas=0;const out=[];
 CHS.forEach((L,ci)=>L.forEach((m,mi)=>{if(!casa(q,m))return;if(!S.spAll&&ci+1>(S.cap||1)){ocultas++;return}
  out.push(`<div class="prow" data-mis="${ci}-${mi}"><span>📖</span><div><b>${hx(m)}</b><small>Missão · ${hx(CH[ci].n)}${done(ci,mi)?" · feita":""}</small></div></div>`)}));
 const tc=R.buscaTC?R.buscaTC(q):[];
 return{html:out.slice(0,8).join("")+tc.join(""),n:out.length+tc.length,ocultas}};
document.addEventListener("click",e=>{const m=e.target.closest("#sR [data-mis]");if(!m)return;const [ci,mi]=m.dataset.mis.split("-").map(Number);
 document.getElementById("srch")?.classList.remove("on");S.open=S.open||{};S.open[ci]=1;save();const b=document.querySelector('#side nav button[data-v="rota"]');if(b)b.click();setTimeout(()=>guia(ci,mi),250)});
addEventListener("load",()=>{if(!S.spAll)setTimeout(()=>fechaFuturos(),0)}); /* spoilers desligados: capítulos à frente começam fechados */

/* ===== capítulo futuro com spoilers desligados: confirmar antes de revelar ===== */
const capAt=()=>S.cap||1,futuro=i=>!S.spAll&&i+1>capAt();
const dC=document.createElement("dialog");dC.className="mgGuia";dC.setAttribute("aria-labelledby","dcT");main.appendChild(dC);
let liberado={};
document.addEventListener("click",e=>{const t=e.target.closest("[data-ch]");if(!t||t.tagName==="INPUT"||!/^\d+$/.test(t.dataset.ch))return;
 const i=+t.dataset.ch;if(!futuro(i)||(S.open&&S.open[i])||liberado[i])return;
 e.preventDefault();e.stopImmediatePropagation();
 dC.innerHTML=`<h3 id="dcT">Revelar o Capítulo ${i+1}?</h3><p>Você está no Cap. ${capAt()} com spoilers desligados. Abrir mostra nomes de missões e guias desse capítulo.</p><div class="fact"><button type="button" class="ghost" data-dn>Agora não</button><button type="button" class="go" data-ds>Revelar</button></div>`;
 dC.querySelector("[data-dn]").onclick=()=>dC.close();dC.querySelector("[data-ds]").onclick=()=>{dC.close();liberado[i]=1;t.click();setTimeout(()=>{delete liberado[i]},0)};dC.showModal()},true);
function fechaFuturos(){if(S.spAll||!S.open)return;let ch=false;Object.keys(S.open).forEach(k=>{if(S.open[k]&&+k+1>capAt()){S.open[k]=0;ch=true}});
 if(ch){save();try{if(typeof drawChaps==="function")drawChaps()}catch(x){}}}
let spAnt=S.spAll,capAnt=S.cap;
document.addEventListener("click",()=>setTimeout(()=>{if((spAnt&&!S.spAll)||S.cap!==capAnt)fechaFuturos();spAnt=S.spAll;capAnt=S.cap},80));
document.addEventListener("change",()=>setTimeout(()=>{if((spAnt&&!S.spAll)||S.cap!==capAnt)fechaFuturos();spAnt=S.spAll;capAnt=S.cap},80));


/* ===== troféus automáticos (só marca, nunca desmarca) ===== */
R.autoTr=(TR)=>{R.trList=TR;S.tr=S.tr||{};S.trAuto=S.trAuto||{};let ch=false;
 const cap=c=>CHS[c]&&CHS[c].every((_,i)=>done(c,i)),mis=n=>{const f=find(n);return f&&done(f[0],f[1])};
 const rule={"just like paradise":()=>mis("Gone Fishing"),"paradise lost":()=>cap(0),"t s ass drug money":()=>cap(1),"vice city baby":()=>cap(2),"top of the world ma":()=>cap(3),"you gotta know when to get off":()=>cap(4),
  "trust":()=>mis("Breakfast Run"),"break the bank":()=>mis("The Cartel Heist"),"family matters":()=>mis("Child's Play"),"dwnfall":()=>mis("Headliners"),"hi jacked":()=>mis("VCIA Takedown"),"snow storm":()=>mis("Operation Savage Glory")};
 TR.forEach(([n],i)=>{const f=rule[nz(n)];if(!f)return;const ok=!!f();
  if(ok&&!S.tr[i]){S.tr[i]=true;S.trAuto[i]=1;ch=true}
  else if(!ok&&S.tr[i]&&S.trAuto[i]){delete S.tr[i];delete S.trAuto[i];ch=true}}); /* marcado sozinho e a missão foi desmarcada: volta a pendente */
 const outros=TR.slice(1).every((_,i)=>S.tr[i+1]);
 if(TR.length&&!S.tr[0]&&outros){S.tr[0]=true;S.trAuto[0]=1;ch=true}else if(S.tr[0]&&S.trAuto[0]&&!outros){delete S.tr[0];delete S.trAuto[0];ch=true}
 if(ch&&typeof save==="function")save();return ch};

R.trFalta=(n,i)=>{const k=nz(n),cnt=c=>{const L=(window.PONTOS||[]).filter(p=>c.includes(p.cat));return[L.filter(R.isDone).length,L.length]};
 const capF=c=>{const L=CHS[c]||[],f=L.filter((_,j)=>!done(c,j)).length;return f?`Faltam ${f} de ${L.length} missões do Cap. ${c+1}`:""};
 const misF=m=>{const f=find(m);return f&&!done(f[0],f[1])?`Falta: ${m}`:""};
 const MAP={"just like paradise":()=>misF("Gone Fishing"),"paradise lost":()=>capF(0),"t s ass drug money":()=>capF(1),"vice city baby":()=>capF(2),"top of the world ma":()=>capF(3),"you gotta know when to get off":()=>capF(4),
  "trust":()=>misF("Breakfast Run"),"break the bank":()=>misF("The Cartel Heist"),"family matters":()=>misF("Child's Play"),"dwnfall":()=>misF("Headliners"),"hi jacked":()=>misF("VCIA Takedown"),"snow storm":()=>misF("Operation Savage Glory")};
 const COL={"positive mental attitude":["md","pontos de meditação"],"you wainker":["wk","locais de WAiNK no app"],"the shootist":["sr","estandes de tiro"],"top fun":["dr","locais de drone"],"don t touch my deck":["cd,tk","cartas (o troféu pede 3 conjuntos)"]};
 if(MAP[k])return MAP[k]();
 if(COL[k]){const[a,b]=cnt(COL[k][0].split(","));return b?`No app: ${a} de ${b} ${COL[k][1]}`:""}
 if(k==="vice got a price platina"){const L=window.R100.trList||[];const f=L.length?L.slice(1).filter((_,j)=>!S.tr[j+1]).length:0;return f?`Faltam ${f} de ${L.length-1} troféus`:""}
 return"Requisito acompanhado só no jogo"};

/* ===== sem internet: aviso discreto com a voz da marca ===== */
{const b=document.createElement("div");b.id="offW";b.setAttribute("role","status");b.textContent="Sem internet. O guia continua funcionando com o que já baixou; a sincronia e os envios voltam sozinhos.";b.hidden=navigator.onLine;document.body.appendChild(b);
 addEventListener("offline",()=>b.hidden=false);addEventListener("online",()=>b.hidden=true)}

/* ===== Troféus e cheats: tela própria (#trofeus), no menu de Coleções e na busca ===== */
{const t=document.createElement("section");t.className="view";t.id="trofeus";t.setAttribute("aria-label","Troféus e cheats");
 t.innerHTML=`<div class="card"><h2>🏆 Troféus e cheats</h2><p class="sub">Troféus com o que falta para cada um e os 61 cheats com o desafio que libera. Tudo que tem spoiler fica borrado até você chegar lá.</p><p class="fanW">⚠ Qualquer cheat ativo bloqueia troféus e o salvamento até você sair do jogo. Salve antes de usar.</p></div>`;
 main.appendChild(t);const nb=document.createElement("button");nb.dataset.v="trofeus";nb.textContent="🏆 Troféus e cheats";nav.appendChild(nb);
 addEventListener("load",()=>{["kTr","kCh"].forEach(id=>{const d=document.getElementById(id);if(d){const cd=d.closest(".card")||d;t.appendChild(cd);d.open=true}})});
 new MutationObserver(()=>{if(t.classList.contains("on")){const b=document.querySelector('#side nav button[data-v="cats2"]');R.drawCats&&R.drawCats()}}).observe(t,{attributes:true,attributeFilter:["class"]})}
R.buscaTC=q=>{const o=[];(R.trList||[]).forEach(([n,how,sp],i)=>{if(!casa(q,n+" "+how))return;const ok=!sp||S.spAll;
  o.push(`<div class="prow" data-trf="tr"><span>🏆</span><div><b>${hx(n)}</b><small>Troféu · ${ok?hx(how):"requisito com spoiler"}${S.tr&&S.tr[i]?" · feito":""}</small></div></div>`)});
 (R.cheats||[]).forEach(([g,l])=>l.forEach(([n,how])=>{if(casa(q,n+" "+how))o.push(`<div class="prow" data-trf="ch"><span>🎮</span><div><b>${hx(n)}</b><small>Cheat (${hx(g)}) · ${hx(how)}</small></div></div>`)}));return o.slice(0,8)};
document.addEventListener("click",e=>{const m=e.target.closest("#sR [data-trf]");if(!m)return;document.getElementById("srch")?.classList.remove("on");const b=document.querySelector('#side nav button[data-v="trofeus"]');if(b)b.click();
 setTimeout(()=>{const d=document.getElementById(m.dataset.trf==="tr"?"kTr":"kCh");if(d){d.open=true;d.scrollIntoView({block:"start"})}},200)});

/* ===== garagem ===== */
const CL={"Coupes":"Cupês","Muscle Cars":"Muscle","Off-Road":"Off-road","Pickups":"Picapes","Sedans":"Sedãs","Sports Cars":"Esportivos","Supercars":"Supercarros","SUVs":"SUVs","Vans":"Vans","Bikes":"Motos e bikes","Watercraft":"Barcos","Aircraft":"Aeronaves","Trucks":"Caminhões","Utility":"Utilitários","Emergency":"Emergência","Military":"Militares","Industrial":"Industriais","Transport":"Transporte"};
const VD={"Coupes":"8F Drafter|Akane|APOC|Arcturus (1993)|Blista (1985)|Cypher|Elegy (1990)|FR36|Futo (1985)|Hustler (1932)|Lasso (1990)|Paragon|Penumbra|Penumbra FF (1997)|Ruiner (1982)|Schutzen|Vectre|Windsor Drop",
"Muscle Cars":"Bobcat 500 (1955)|Buccaneer (1965)|Chino (1965)|Coquette (1964)|Devanity (1959)|Deviant (1972)|Dominator|Dominator ASP|Dominator GT|Dominator (1965)|Ganado (1970)|Gauntlet Hellfire|Gauntlet Custom (1969)|Hermes (1950)|Manana (1977)|Phoenix (1977)|Picador (1972)|Slamvan (1956)|Stallion (1968)|Stanier (1955)|Transgressor (1967)|Tulip (1972)|Tulip M-100 (1978)|Vamos (1974)|Vigero ZX Convertible|Yosemite (1967)",
"Off-Road":"Bandito (1977)|Blast|Dominator Buggy (1967)|Injection (1973)|Marshall|Outlaw|Swamp Blaster|Wastelander",
"Pickups":"Bison|Bison 900 (1995)|Bison 1800|Bison 3800|Bobcat XL (1984)|Caracara 4x4|Contender|Montagne Pickup|Rancher (1986)|Rebel (1984)|Reclaimer|Reclaimer (1970)|Riata|Sandking XL|Sandking XT|Walton L35 (1981)|Yosemite 1500",
"Sedans":"Animus|Asterope GZ|Bogan|Buffalo (2007)|Buffalo STX (2019)|Chavos XS|Emperor (1985)|Feroci (1998)|Greta|Grouse (1992)|Impaler LX (1980)|Impaler (2020)|Impaler SZ (1995)|Intruder|Jugular|Lowline|Parkland (1971)|PMP 700|Primo|Raiden|Schafter S|Stanier (1998)|Stanier G2|Sugoi|Sungrazer (1961)|Tailgater S|Transient|V-STR|Woodland (1985)",
"Sports Cars":"Banshee|Carbonizzare|Comet S2|Comet Retro Custom (1988)|Coquette|Coquette D10|Growler|Kit Car|Mamba GT (1964)|Neon|Schafter V12|Sentinel (1985)|Sultan",
"Supercars":"Cheetah Classic (1995)|Emerus|Furia|Infernus Classic (1996)|Itali RSX|Tempesta|Thrax|Vitello|Zorrusso",
"SUVs":"Aleutian|Allander|Astron|Baller|Baller ST-D|Cavalcade XL|Crawler (1982)|Dorado|Dubsta|Granger|Granger 3600LX|Gresley XT|Hellion (1995)|Jubilee|Kamacho|Landstalker XL|Terminus|Montagne|Montagne XL|Riata (1970)|Rebla GTS|Toros|XLS",
"Vans":"Boxville|Burrito (1998)|Journey (1978)|Moocher (1983)|Rumpo|Shifter|Shuttle|Sojourn|Speedo|Spritz|Trotter (1995)|Vivanite|Youga Classic (1974)|Youga XL (1979)",
"Bikes":"Aerobike|Alvino V1|Aphid|Avarus|BMX|Boomazoom|Carbon RS|Cliffhanger (1972)|Cruiser|Crusher|Double-T|Enduro (1972)|Erode|Esskey|Fan-E|FCR 1000|Lectro|LomBike|Manchez|Nightblade|Nimbe|Ragno|Sanchez|Scorcher|SFB 1000|Sovereign 107|Street Blazer|Verus|Zombie Bobber",
"Watercraft":"500|700 GT|Airboat 09|Azure|CB69|Clarion|Como|Cretacean|Dibnah|Flatdeck|Fortune|Hemming|Hydroblast|Kayak|L20S|L35P|Marquis|Nepa|Pontoon|Rhode|S23 CCS|Sea Enchantress|Sedna|Shasa|Squalo|Tao|Torlan|Yakuruna",
"Aircraft":"015A|020|300-H|Crake|Dodo|Duster|Mallard|Mammatus|Maverick|Nimbus|Sea Sparrow|Shamal|Streamer 216-C|SuperVolito|Swift|Volatus",
"Trucks":"Benson (1997)|Biff|D7700|Guardian TX2|Hauler|Iota|MB2-10|Mule|Packer|Phantom Custom (1981)|Rubble",
"Utility":"Airtug|Caddy|Caddy (1982)|Golfer (1932)|Lifta|Ripley|Taco Van|TH42 Telehandler|Yankee (1980)",
"Emergency":"Ambulance|Brigade|Pumper|Garda|Police Riot|Stockade (1999)",
"Military":"APC|Buzzard|Cargobob|P-996 LAZER|Patriot (1992)|Rhino Tank|Ridgway|Valkyrie",
"Industrial":"B3000 Excavator|Bulldozer|CR5013|Dump|Furrow TC2350|Fieldmaster (1999)",
"Transport":"Airport Bus|Bus|Dashound|Rental Shuttle Bus|Seacab"};
const V=[];Object.entries(VD).forEach(([c,l])=>l.split("|").forEach(n=>V.push({c,n,k:c+":"+n})));
const RAROS=(typeof RC!=="undefined"?RC:[]);
const raro=n=>{const k=nz(n.replace(/\(\d{4}\)/,""));return RAROS.find(r=>nz(r[0]).endsWith(k))};
R.garagem=V;
const sec=document.createElement("section");sec.className="view";sec.id="garagem";sec.setAttribute("aria-label","Garagem");
sec.innerHTML=`<h2>🚗 Garagem</h2><p class="sub">Catálogo para marcar os veículos que você já tem. <b>É um contador separado</b>: não entra no % do 100%, mas fica salvo no backup e na sincronia.</p>
<div class="card gAv">📍 <b>Onde aparece:</b> modelos com o botão “pontos onde aparece” abrem o nosso mapa já enquadrado nos locais conhecidos (camada Veículos, fonte aberta). Os raros (⭐) têm também o local do nosso guia. <b>Preço</b> ainda sem fonte aberta para a maioria, então não mostramos nada inventado.</div>
<div class="card"><label class="m2search"><span class="sr">Buscar veículo</span><input id="gq" type="search" placeholder="Buscar veículo" autocomplete="off"></label>
<div class="gCh" id="gch" role="group" aria-label="Filtrar por classe"></div><small id="gcnt" aria-live="polite"></small></div>
<div id="glist"></div><small class="mgCr">Lista de modelos adaptada de <a href="https://gta.wiki/w/Vehicles_in_GTA_VI" target="_blank" rel="noopener">GTA Wiki</a> (CC BY-SA 4.0). Preço e local só aparecem quando há fonte aberta; os raros vêm do nosso guia de carros raros.</small>`;
main.appendChild(sec);
let fc="";
function gdraw(){S.gar=S.gar||{};const q=nz(document.getElementById("gq").value);
 document.getElementById("gch").innerHTML=[["","Todas"],...Object.keys(VD).map(c=>[c,CL[c]])].map(([c,l])=>`<button type="button" class="chip ${fc===c?"on":""}" data-gc="${c}" aria-pressed="${fc===c}">${l}</button>`).join("");
 const L=V.filter(v=>(!fc||v.c===fc)&&(!q||casa(q,v.n)));const tem=V.filter(v=>S.gar[v.k]).length;
 document.getElementById("gcnt").textContent=`Tenho ${tem} de ${V.length} modelos (contador da Garagem) · ${L.length} na lista`;
 document.getElementById("glist").innerHTML=L.length?L.map(v=>{const r=raro(v.n);return `<label class="ms tl ${S.gar[v.k]?"d":""}"><input type="checkbox" data-gk="${hx(v.k)}" ${S.gar[v.k]?"checked":""}><span><b>${hx(v.n)}</b><small>${CL[v.c]}${r?` · ⭐ raro: ${hx(r[1])}, ${hx(r[2])}`:" · preço: sem fonte ainda"}</small></span></label>${(n=>n?`<button type="button" class="ghost gSp" data-gsp="${hx(v.n)}">📍 ${n} ponto${n>1?"s":""} onde aparece</button>`:"")(R.spawnsDe?R.spawnsDe(v.n):0)}`}).join(""):`<p class="sub">Nenhum veículo com esse nome. Confira a grafia ou tire o filtro de classe.</p>`}
sec.addEventListener("click",e=>{const b=e.target.closest("[data-gc]");if(b){fc=b.dataset.gc;gdraw()}const sp=e.target.closest("[data-gsp]");if(sp&&R.verSpawns)R.verSpawns(sp.dataset.gsp)});
sec.addEventListener("input",e=>{if(e.target.id==="gq")gdraw()});
sec.addEventListener("change",e=>{const k=e.target.dataset.gk;if(k){S.gar=S.gar||{};if(e.target.checked)S.gar[k]=1;else delete S.gar[k];save();gdraw()}});
new MutationObserver(()=>{if(sec.classList.contains("on"))gdraw()}).observe(sec,{attributes:true,attributeFilter:["class"]});
const nb=document.createElement("button");nb.dataset.v="garagem";nb.textContent="🚗 Garagem";nav.appendChild(nb);
})();

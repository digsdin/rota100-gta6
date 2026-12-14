/* Parte B · 6 — Pinos personalizados com nota (S.pins) e nota livre por item e por missão (S.notas).
   Tudo fica dentro do progresso (gta6r2): vai junto na sincronia e no backup. */
(()=>{
const R=window.R100;if(!R)return;
const ic=n=>window.icon?icon(n):"";
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const NS="http://www.w3.org/2000/svg";
S.notas=S.notas||{};S.pins=Array.isArray(S.pins)?S.pins:[];
const MAX=500;
const toast=t=>{let el=document.getElementById("o4t");if(!el){el=document.createElement("div");el.id="o4t";el.setAttribute("role","status");document.body.appendChild(el)}el.textContent=t;el.classList.add("on");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("on"),2600)};

/* ===== janela simples para editar ===== */
const dlg=document.createElement("dialog");dlg.id="ntDlg";document.body.appendChild(dlg);
const abrir=h=>{dlg.innerHTML=h;try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}};
const fechar=()=>{try{dlg.close()}catch(e){dlg.removeAttribute("open")}};
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest("[data-cx]"))fechar()});

/* ===== nota livre por item (na ficha) ===== */
const fi=document.getElementById("ficha");
function notaFicha(){const slot=fi&&fi.querySelector(".fotoSlot");const id=fi&&fi.dataset.pid;if(!slot||!id||fi.querySelector(".ntBox"))return;
 const b=document.createElement("div");b.className="ntBox";
 b.innerHTML=`<label for="ntTxt">${ic("notebook-pen")} Minha nota</label><textarea id="ntTxt" maxlength="${MAX}" rows="2" placeholder="Ex.: volto aqui de barco; precisa de pé de cabra">${hx(S.notas[id]||"")}</textarea><small class="ntSt" aria-live="polite"></small>`;
 slot.before(b);const ta=b.querySelector("textarea"),st=b.querySelector(".ntSt");let t;
 ta.addEventListener("input",()=>{clearTimeout(t);t=setTimeout(()=>{const v=ta.value.trim();if(v)S.notas[id]=v;else delete S.notas[id];save();st.textContent=v?"Salvo":"Nota apagada";marcar()},400)})}
if(fi)new MutationObserver(()=>{if(fi.classList.contains("on"))notaFicha()}).observe(fi,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});

/* ===== nota por missão (Rota) ===== */
function botoesMissao(){const rv=document.getElementById("rota");if(!rv||!rv.classList.contains("on"))return;document.querySelectorAll("#rota input[data-m]").forEach(i=>{const l=i.closest("label");if(!l||l.querySelector(".ntM"))return;
 const k="m:"+i.dataset.m;const b=document.createElement("button");b.type="button";b.className="ntM";b.dataset.nk=k;b.setAttribute("aria-label","Nota da missão");b.innerHTML=ic("notebook-pen");l.appendChild(b)});marcar()}
document.addEventListener("click",e=>{const b=e.target.closest(".ntM");if(!b)return;e.preventDefault();e.stopPropagation();
 const k=b.dataset.nk,nome=(b.closest("label").querySelector("span:not(.num)")||{}).textContent||"Missão";
 abrir(`<h2>Nota da missão</h2><p class="mut">${hx(nome)}</p><textarea id="ntMTxt" maxlength="${MAX}" rows="4">${hx(S.notas[k]||"")}</textarea>
 <div class="cfgRow"><button type="button" class="go" id="ntMOk">Salvar</button><button type="button" class="ghost" data-cx>Cancelar</button></div>`);
 dlg.querySelector("#ntMOk").onclick=()=>{const v=dlg.querySelector("#ntMTxt").value.trim();if(v)S.notas[k]=v;else delete S.notas[k];save();fechar();marcar();toast(v?"Nota salva":"Nota apagada")};
 setTimeout(()=>dlg.querySelector("textarea").focus(),40)},true);

/* indicador de nota nas listas */
function marcar(){
 document.querySelectorAll(".ntM").forEach(b=>b.classList.toggle("tem",!!S.notas[b.dataset.nk]));
 document.querySelectorAll("#ordem input[data-t]").forEach(i=>{const p=(window.PONTOS||[]).find(q=>q.src==="t"&&q.inp===i);const l=i.closest("label");if(!l)return;
  let n=l.querySelector(".ntTag");const tx=p&&S.notas[p.id];if(tx){if(!n){n=document.createElement("small");n.className="ntTag";l.querySelector("span")&&l.querySelector("span").appendChild(n)}n.textContent="📝 "+tx}else if(n)n.remove()})}

/* ===== pinos personalizados no Perto de mim ===== */
const pM=document.getElementById("pM");
let criando=false;
if(pM){
 const card=pM.closest(".card")||pM.parentElement;
 const bar=document.createElement("div");bar.className="pinBar";
 bar.innerHTML=`<button type="button" class="ghost" id="pinNovo">${ic("pin")} Novo pino</button><span class="mut" id="pinDica"></span>`;
 card.insertBefore(bar,card.firstChild);
 const lista=document.createElement("div");lista.className="card";lista.id="pinLista";card.after(lista);
 document.getElementById("pinNovo").onclick=()=>{criando=!criando;document.getElementById("pinNovo").classList.toggle("on",criando);
  document.getElementById("pinDica").textContent=criando?"Toque no mapa onde quer o pino.":"";};
 /* toque no mapa no modo "novo pino" cria o pino (antes do "onde estou") */
 pM.addEventListener("click",e=>{if(!criando)return;e.stopImmediatePropagation();e.preventDefault();
  const pt=pM.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(pM.getScreenCTM().inverse());
  criando=false;document.getElementById("pinNovo").classList.remove("on");document.getElementById("pinDica").textContent="";
  editar({id:"u"+Date.now().toString(36),x:Math.round(q.x),y:Math.round(q.y),nome:"",nota:"",criado:Date.now()},true)},true);
 document.addEventListener("click",e=>{const c=e.target.closest("#pM [data-upin], #pinLista [data-upin]");if(!c)return;e.stopPropagation();e.preventDefault();
  const p=S.pins.find(x=>x.id===c.dataset.upin);if(!p)return;if(c.dataset.act==="ver"){const m=pM._mz;if(m)m.focus(p.x,p.y,200);pM.scrollIntoView({block:"center",behavior:"smooth"});return}editar(p,false)},true);
 new MutationObserver(()=>setTimeout(pinta,0)).observe(pM,{childList:true});
}
function editar(p,novo){
 abrir(`<h2>${novo?"Novo pino":"Editar pino"}</h2>
 <label class="mut" for="pnNome">Nome</label><input id="pnNome" maxlength="60" value="${hx(p.nome)}" placeholder="Ex.: carro raro que vi">
 <label class="mut" for="pnNota">Nota</label><textarea id="pnNota" rows="3" maxlength="${MAX}" placeholder="Detalhes para lembrar">${hx(p.nota)}</textarea>
 <div class="cfgRow"><button type="button" class="go" id="pnOk">Salvar</button>${novo?"":`<button type="button" class="dangerBtn" id="pnDel">Apagar pino</button>`}<button type="button" class="ghost" data-cx>Cancelar</button></div>`);
 dlg.querySelector("#pnOk").onclick=()=>{p.nome=dlg.querySelector("#pnNome").value.trim()||"Meu pino";p.nota=dlg.querySelector("#pnNota").value.trim();
  if(novo)S.pins.push(p);save();fechar();pinta();toast(novo?"Pino criado":"Pino salvo")};
 const d=dlg.querySelector("#pnDel");if(d)d.onclick=()=>{if(!confirm(`Apagar o pino "${p.nome}"?`))return;S.pins=S.pins.filter(x=>x!==p);save();fechar();pinta();toast("Pino apagado")};
 setTimeout(()=>dlg.querySelector("#pnNome").focus(),40)}
function pinta(){
 if(!pM)return;let g=pM.querySelector("g.uPins");if(g)g.remove();g=document.createElementNS(NS,"g");g.setAttribute("class","uPins");
 S.pins.forEach(p=>{const c=document.createElementNS(NS,"rect");const s=32;c.setAttribute("x",p.x-s/2);c.setAttribute("y",p.y-s/2);c.setAttribute("width",s);c.setAttribute("height",s);c.setAttribute("rx",5);
  c.setAttribute("fill","#b388ff");c.setAttribute("stroke","#160612");c.setAttribute("stroke-width","2");c.setAttribute("transform",`rotate(45 ${p.x} ${p.y})`);c.dataset.upin=p.id;c.style.cursor="pointer";
  const t=document.createElementNS(NS,"title");t.textContent=p.nome+(p.nota?" — "+p.nota:"");c.appendChild(t);g.appendChild(c)});
 pM.appendChild(g);
 /* tamanho constante na tela, como os outros pinos */
 const vb=(pM.getAttribute("viewBox")||"0 0 1000 1000").split(" ").map(Number),k=Math.max(vb[2]/1000,.22);
 g.querySelectorAll("rect").forEach(r=>{const p=S.pins.find(x=>x.id===r.dataset.upin);const s=32*k;r.setAttribute("x",p.x-s/2);r.setAttribute("y",p.y-s/2);r.setAttribute("width",s);r.setAttribute("height",s);r.setAttribute("rx",5*k)});
 const L=document.getElementById("pinLista");if(!L)return;
 const me=S.me,d=p=>me?Math.hypot(p.x-me.x,p.y-me.y)*R.M_PER_U:null;
 const ord=[...S.pins].sort((a,b)=>(d(a)??0)-(d(b)??0));
 L.innerHTML=`<h3>${ic("pin")} Meus pinos <small class="mut">(${S.pins.length})</small></h3>`+(ord.length?ord.map(p=>{const m=d(p);return `<div class="pinRow"><button type="button" class="pinGo" data-upin="${p.id}" data-act="ver" aria-label="Ver ${hx(p.nome)} no mapa">${ic("map-pin")}</button><div><b>${hx(p.nome)}</b>${p.nota?`<small>${hx(p.nota)}</small>`:""}</div>${m!=null?`<span class="dist">~${m<1000?Math.round(m/50)*50+" m":(m/1000).toFixed(1).replace(".",",")+" km"}</span>`:""}<button type="button" class="ghost" data-upin="${p.id}">Editar</button></div>`}).join(""):`<p class="mut">Nenhum pino ainda. Toque em "Novo pino" e depois no mapa.</p>`)}
/* mantém o tamanho dos pinos ao dar zoom */
if(pM)new MutationObserver(()=>{clearTimeout(pinta.t);pinta.t=setTimeout(()=>{const g=pM.querySelector("g.uPins");if(g){const vb=(pM.getAttribute("viewBox")||"0 0 1000 1000").split(" ").map(Number),k=Math.max(vb[2]/1000,.22);g.querySelectorAll("rect").forEach(r=>{const p=S.pins.find(x=>x.id===r.dataset.upin);if(!p)return;const s=32*k;r.setAttribute("x",p.x-s/2);r.setAttribute("y",p.y-s/2);r.setAttribute("width",s);r.setAttribute("height",s);r.setAttribute("rx",5*k)})}},30)}).observe(pM,{attributes:true,attributeFilter:["viewBox"]});

let t2;const agenda=()=>{clearTimeout(t2);t2=setTimeout(()=>{botoesMissao();marcar()},150)};
document.addEventListener("click",e=>{if(e.target.closest("nav button[data-v],.g9,#subT button,[data-ch]"))agenda()});
const rota=document.getElementById("chaps");if(rota)new MutationObserver(agenda).observe(rota,{childList:true,subtree:true});
botoesMissao();pinta();marcar();
R.notas={pinta,marcar};

const st=document.createElement("style");st.textContent=`
.ntBox{margin-top:10px;display:flex;flex-direction:column;gap:6px}
.ntBox label{display:flex;align-items:center;gap:6px;font-weight:600;font-size:14px}
.ntBox textarea,#ntDlg textarea,#ntDlg input{width:100%;min-height:44px;padding:10px 12px;border-radius:12px;border:1px solid var(--ln);background:#0b0710;color:var(--tx);font:inherit;font-size:16px;resize:vertical}
.ntSt{font-size:12.5px;color:#22e3cf;min-height:1em}
.ntM{margin-left:auto;min-width:44px;min-height:44px;border:0;border-radius:10px;background:none;color:var(--mut2,#c4b8d8);cursor:pointer;opacity:.75}
.ntM.tem{color:#ffd35a;opacity:1}
.ntTag{display:block;margin-top:4px;color:#ffd35a;font-size:13px}
#ntDlg{max-width:min(460px,calc(100vw - 24px));width:100%;border:1px solid var(--ln);border-radius:18px;background:linear-gradient(180deg,#1f1530,#160f1f);color:var(--tx);padding:18px}
#ntDlg::backdrop{background:rgba(5,2,10,.7)}
#ntDlg h2{margin:0 0 8px}#ntDlg label{display:block;margin:10px 0 4px}
.pinBar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}
#pinNovo.on{border-color:#b388ff!important;background:rgba(179,136,255,.18)!important}
.pinRow{display:grid;grid-template-columns:auto 1fr auto auto;gap:10px;align-items:center;padding:6px 0;border-top:1px solid #ffffff10}
.pinRow small{display:block;color:var(--mut2,#c4b8d8);font-size:13px}
.pinGo{min-width:44px;min-height:44px;border-radius:12px;border:1px solid #b388ff66;background:rgba(179,136,255,.12);color:#d9c6ff;cursor:pointer}
`;document.head.appendChild(st);
})();

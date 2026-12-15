/* Fase 1 · Frente 4 — Configurações: exportar / importar progresso (backup) e Zerar tudo.
   O backup guarda exatamente o que fica no localStorage (as mesmas chaves que a sincronia usa). */
(()=>{
const KEYS=["gta6r2","gta6found","gta6custom"],FMT="rota100-backup",VER=1;
const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ic=(n)=>window.icon?icon(n):"";
const syncOn=()=>ls.g("gta6syncOn")==="1"&&!!ls.g("gta6sync");
const pctNow=()=>((document.getElementById("pct")||{}).textContent||"0%").trim();

/* resumo de um estado salvo: missões, itens marcados, data */
function resumo(raw){let s={};try{s=JSON.parse(raw||"{}")||{}}catch(e){}
 const n=o=>o&&typeof o==="object"?Object.values(o).filter(Boolean).length:0;
 return{miss:n(s.m),itens:n(s.c)+n(s.t)+n(s.x),passos:n(s.i),cap:+s.cap||1}}

/* ===== tela ===== */
const main=document.querySelector("main"),nav=document.querySelector("#side nav");
const sec=document.createElement("section");sec.className="view";sec.id="config";
sec.innerHTML=`<div class="card"><h2>Configurações</h2><p class="mut">Backup do progresso e opções do aparelho.</p></div>
<div class="card cfg">
 <h3>${ic("save")} Backup do progresso</h3>
 <p class="mut">Baixe um arquivo com tudo o que você marcou. Serve para guardar uma cópia, trocar de navegador ou voltar atrás.</p>
 <div class="cfgRow"><button type="button" class="go" id="cfExp">${ic("download")} Exportar progresso</button>
 <label class="ghost cfgFile" for="cfImp">${ic("upload")} Importar progresso</label><input type="file" id="cfImp" accept=".json,application/json" hidden></div>
 <p id="cfLast" class="mut"></p>
 <div id="cfMsg" role="status" aria-live="polite"></div>
</div>
<div class="card cfg">
 <h3>${ic("cloud")} Sincronia</h3>
 <p class="mut" id="cfSync"></p>
</div>
<div class="card cfg danger">
 <h3>${ic("trash-2")} Zerar tudo</h3>
 <p class="mut">Apaga todo o progresso deste aparelho: missões, itens, contadores, ajustes de pino e preferências do app. Não dá para desfazer.</p>
 <button type="button" class="ghost dangerBtn" id="cfZero">Zerar tudo…</button>
</div>`;
main.appendChild(sec);
setTimeout(()=>{const v=document.createElement("p");v.id="cfVer";v.className="mut";v.style.cssText="text-align:center;margin:16px 0 0";v.textContent="Rota 100% · versão "+((window.R100&&window.R100.versao)||"");sec.appendChild(v);const fa=document.createElement("p");fa.className="fanW";fa.textContent="ℹ️ App de fã, não oficial. Sem vínculo com a Rockstar Games ou a Take-Two.";const h=sec.querySelector("h2");if(h)h.after(fa);else sec.prepend(fa);
 const fl=document.createElement("details");fl.className="card fontes";fl.id="cfFontes";fl.innerHTML=`<summary><b>📚 Fontes e licenças</b></summary>
 <p class="fanW">ℹ️ App de fã, não oficial. Sem vínculo com a Rockstar Games ou a Take-Two. Nomes e marcas de GTA pertencem aos donos.</p>
 <ul>
 <li><b>Posições exatas dos itens:</b> <a href="https://github.com/fbritoferreira/gta6" target="_blank" rel="noopener">Open GTA 6 Map (fbritoferreira)</a>, <a href="https://creativecommons.org/licenses/by/4.0/deed.pt_BR" target="_blank" rel="noopener">CC BY 4.0</a>. Alteração: coordenadas convertidas para o nosso mapa e casadas com os nossos itens.</li>
 <li><b>Imagem do mapa e pontos de referência:</b> <a href="https://map.gtadb.org" target="_blank" rel="noopener">YANIS v18 · GTADB.ORG / Map GTA contributors</a>, CC BY 4.0. Alteração: cores e recorte em blocos.</li>
 <li><b>Resumos de missão e lista de veículos:</b> <a href="https://gta.wiki" target="_blank" rel="noopener">GTA Wiki</a>, CC BY-SA 4.0, adaptados para o português.</li>
 <li><b>Fotos dos locais nas fichas:</b> <a href="https://github.com/fbritoferreira/gta6" target="_blank" rel="noopener">Open GTA 6 Map (fbritoferreira)</a>, <a href="https://creativecommons.org/licenses/by/4.0/deed.pt_BR" target="_blank" rel="noopener">CC BY 4.0</a>; prints do jogo © Rockstar Games. Alteração: redimensionadas para celular.</li>
 <li><b>Prints da comunidade:</b> enviados por jogadores com autorização de uso no Rota 100%, com crédito “Comunidade Rota 100%”, depois de moderação.</li>
 <li><b>Ícones:</b> <a href="https://lucide.dev" target="_blank" rel="noopener">Lucide</a>, licença ISC.</li>
 <li><b>Selos de posição:</b> ✅ exata (fonte aberta, item a item) · 🟠 aproximada (prédio ou ponto de referência próximo) · 🟡 região (centro do bairro).</li>
 </ul>`;sec.appendChild(fl)},0);
const nb=document.createElement("button");nb.dataset.v="config";nb.textContent="⚙️ Configurações";nb.className="navOld";if(nav)nav.appendChild(nb);
/* atalho no menu (gaveta), junto do Modo live */
const lw=document.querySelector("#side .liveW")||nav;
const sb=document.createElement("button");sb.type="button";sb.id="cfgBtn";sb.innerHTML=`${ic("settings")} Configurações`;
sb.onclick=()=>nb.click();if(lw)lw.appendChild(sb);
/* tira o "Zerar tudo" do rodapé */
const foot=document.querySelector(".foot");if(foot)foot.remove();

const msg=(t,kind)=>{const m=document.getElementById("cfMsg");m.className=kind||"";m.innerHTML=t};
const drawSync=()=>{document.getElementById("cfSync").textContent=syncOn()?"Ligada: seu progresso também fica na nuvem. Ao importar um backup, você escolhe se envia para a nuvem.":"Desligada. Para ligar, use o botão Sincronizar na barra de capítulo."};
document.addEventListener("click",e=>{if(e.target.closest('[data-v="config"],#cfgBtn'))setTimeout(()=>{drawSync();drawBk()},0)});drawSync();

/* ===== exportar ===== */
function exportar(modo){
 const dados={};KEYS.forEach(k=>{const v=ls.g(k);if(v!=null)dados[k]=v});
 const d=new Date(),dia=d.toLocaleDateString("sv");
 const arq={formato:FMT,versao:VER,exportado_em:d.toISOString(),app:"Rota 100% · GTA VI",pct:pctNow(),dados};
 const nome=`rota100-backup-${dia}.json`,txt=JSON.stringify(arq,null,1);
 const blob=new Blob([txt],{type:"application/json"});
 const marcar=()=>{ls.s("r100lastbackup",d.toISOString());drawBk()};
 const baixar=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=nome;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);marcar();msg(`${ic("check")} Backup baixado: <b>${nome}</b>`,"ok")};
 /* no celular, abre o menu de compartilhar (salvar em Arquivos, Drive, WhatsApp...) */
 let f=null;try{f=new File([txt],nome,{type:"application/json"})}catch(e){}
 if(modo==="share"&&f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:"Backup Rota 100%"}).then(()=>{marcar();msg(`${ic("check")} Backup compartilhado: <b>${nome}</b>`,"ok")}).catch(e=>{if(e&&e.name!=="AbortError")baixar()});return}
 baixar();
}
const podeComp=(()=>{try{return !!(navigator.canShare&&navigator.canShare({files:[new File(["{}"],"t.json",{type:"application/json"})]}))}catch(e){return false}})();
function drawBk(){const el=document.getElementById("cfLast");if(!el)return;const t=ls.g("r100lastbackup");
 const tem=resumo(ls.g("gta6r2"));const temAlgo=tem.miss+tem.itens+tem.passos>0;
 if(!t){el.innerHTML=temAlgo?`${ic("triangle-alert")} Você ainda não fez nenhum backup.`:"Nenhum backup ainda. Quando marcar algo, baixe um para não perder o progresso se limpar o navegador.";el.className=temAlgo?"warn":"";return}
 const dias=Math.floor((Date.now()-new Date(t))/864e5);
 el.innerHTML=`Último backup: <b>${new Date(t).toLocaleDateString("pt-BR")}</b>${dias>=7&&temAlgo?` (há ${dias} dias, vale fazer outro)`:""}`;el.className=dias>=7&&temAlgo?"warn":""}
document.getElementById("cfExp").onclick=()=>exportar(podeComp?"share":"");
if(podeComp){const b=document.getElementById("cfExp");b.innerHTML=`${ic("download")} Exportar / compartilhar`}
drawBk();

/* ===== importar ===== */
function validar(txt){
 let j;try{j=JSON.parse(txt)}catch(e){return["Este arquivo não é um JSON válido."]}
 if(!j||j.formato!==FMT)return["Este arquivo não é um backup do Rota 100%."];
 if(typeof j.versao!=="number"||j.versao>VER)return[`Este backup é de uma versão mais nova do app (formato ${hx(j.versao)}). Atualize o app e tente de novo.`];
 if(!j.dados||typeof j.dados!=="object")return["O backup está incompleto (faltam os dados)."];
 if(typeof j.dados.gta6r2!=="string")return["O backup não tem o progresso principal."];
 let s;try{s=JSON.parse(j.dados.gta6r2)}catch(e){return["O progresso dentro do backup está corrompido."]}
 if(!s||typeof s!=="object"||Array.isArray(s)||(s.m&&typeof s.m!=="object")||(s.r&&typeof s.r!=="object"))return["O progresso dentro do backup tem um formato inesperado."];
 for(const k of Object.keys(j.dados)){if(!KEYS.includes(k))return[`O backup tem um campo desconhecido (${hx(k)}).`];if(typeof j.dados[k]!=="string")return["O backup tem um campo com formato errado."]}
 if(j.dados.gta6found!=null){try{JSON.parse(j.dados.gta6found)}catch(e){return["Os itens achados no backup estão corrompidos."]}}
 if(j.dados.gta6custom!=null){try{JSON.parse(j.dados.gta6custom)}catch(e){return["As notas do backup estão corrompidas."]}}
 return[null,j]}

window.R100Backup={validar,resumo,KEYS,FMT,VER,exportar}; /* exposto para tests/test_backup.py */
const dlg=document.createElement("dialog");dlg.id="cfDlg";document.body.appendChild(dlg);
const abrir=html=>{dlg.innerHTML=html;try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}};
const fechar=()=>{try{dlg.close()}catch(e){dlg.removeAttribute("open")}};
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest("[data-cx]"))fechar()});

function aplicar(j,nuvem){
 KEYS.forEach(k=>ls.s(k,j.dados[k]==null?null:j.dados[k]));
 if(syncOn()){if(nuvem)ls.s("gta6syncDirty","1");else ls.s("gta6syncOn",null)}
 try{sessionStorage.setItem("r100msg","Progresso restaurado do backup.")}catch(e){}
 location.reload();
}
document.getElementById("cfImp").addEventListener("change",async e=>{
 const f=e.target.files[0];e.target.value="";if(!f)return;
 if(f.size>5e6){msg("O arquivo é grande demais para ser um backup do Rota 100%.","err");return}
 const [erro,j]=validar(await f.text());
 if(erro){msg(`${ic("triangle-alert")} ${erro} Nada foi alterado.`,"err");return}
 const a=resumo(ls.g("gta6r2")),b=resumo(j.dados.gta6r2);
 const quando=(()=>{try{return new Date(j.exportado_em).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"})}catch(x){return"?"}})();
 abrir(`<h2>Restaurar backup?</h2>
 <p class="mut">Backup de <b>${hx(quando)}</b>. O progresso atual deste aparelho será <b>substituído</b>.</p>
 <table class="cfgT"><tr><th></th><th>Agora</th><th>No backup</th></tr>
 <tr><td>Completo</td><td>${hx(pctNow())}</td><td>${hx(j.pct||"—")}</td></tr>
 <tr><td>Missões</td><td>${a.miss}</td><td>${b.miss}</td></tr>
 <tr><td>Itens marcados</td><td>${a.itens}</td><td>${b.itens}</td></tr>
 <tr><td>Capítulo</td><td>${a.cap>=6?"final":a.cap}</td><td>${b.cap>=6?"final":b.cap}</td></tr></table>
 ${syncOn()?`<p class="mut">A sincronia está ligada. Escolha se o progresso restaurado também vai para a nuvem (e para os outros aparelhos).</p>
 <div class="cfgRow col"><button type="button" class="go" data-ok="1">Restaurar e enviar para a nuvem</button><button type="button" class="ghost" data-ok="0">Restaurar só neste aparelho (desliga a sincronia)</button><button type="button" class="ghost" data-cx>Cancelar</button></div>`
 :`<div class="cfgRow"><button type="button" class="go" data-ok="1">Restaurar</button><button type="button" class="ghost" data-cx>Cancelar</button></div>`}`);
 dlg.querySelectorAll("[data-ok]").forEach(bt=>bt.onclick=()=>aplicar(j,bt.dataset.ok==="1"));
});

/* ===== zerar tudo ===== */
document.getElementById("cfZero").onclick=()=>{
 abrir(`<h2>Zerar tudo?</h2>
 <p>Isso apaga <b>todo</b> o seu progresso neste aparelho (${hx(pctNow())}). Não dá para desfazer.</p>
 ${syncOn()?`<p class="warnTxt">${ic("triangle-alert")} A sincronia está ligada: o progresso também será apagado na nuvem e nos outros aparelhos.</p>`:""}
 <p class="mut">Recomendado: baixe um backup antes.</p>
 <div class="cfgRow"><button type="button" class="ghost" id="zExp">${ic("download")} Exportar backup antes</button></div>
 <label class="mut" for="zTxt">Para confirmar, digite <b>ZERAR</b>:</label>
 <input id="zTxt" autocomplete="off" autocapitalize="characters" spellcheck="false">
 <div class="cfgRow"><button type="button" class="dangerBtn" id="zGo" disabled>Apagar todo o progresso</button><button type="button" class="ghost" data-cx>Cancelar</button></div>`);
 const t=dlg.querySelector("#zTxt"),g=dlg.querySelector("#zGo");
 dlg.querySelector("#zExp").onclick=()=>exportar(podeComp?"share":"");
 t.oninput=()=>{g.disabled=t.value.trim().toUpperCase()!=="ZERAR"};
 g.onclick=()=>{KEYS.forEach(k=>ls.s(k,null));if(syncOn())ls.s("gta6syncDirty","1");
  try{sessionStorage.setItem("r100msg","Progresso zerado.")}catch(e){}location.reload()};
 setTimeout(()=>t.focus(),50);
};

/* aviso depois de recarregar */
try{const m=sessionStorage.getItem("r100msg");if(m){sessionStorage.removeItem("r100msg");setTimeout(()=>{let el=document.getElementById("o4t");if(!el){el=document.createElement("div");el.id="o4t";el.setAttribute("role","status");document.body.appendChild(el)}el.textContent="✓ "+m;el.classList.add("on");setTimeout(()=>el.classList.remove("on"),3500)},600)}}catch(e){}

const st=document.createElement("style");st.textContent=`
#config .cfg h3{display:flex;align-items:center;gap:8px;font-size:17px;margin:0 0 6px}
.cfgRow{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}.cfgRow.col{flex-direction:column}
.cfgRow .go,.cfgRow .ghost,.cfgFile{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 16px;cursor:pointer}
.cfgFile{border-radius:12px;border:1px solid var(--ln);font-weight:600;font-size:14px}
#cfLast{margin:10px 0 0}#cfLast.warn{color:#ffc2cd}#cfMsg{margin-top:10px;font-size:14px}#cfMsg.ok{color:#22e3cf}#cfMsg.err{color:#ff9db0}
.cfg.danger{border-color:#ff5a7a66}
.dangerBtn{min-height:44px;padding:0 16px;border-radius:12px;border:1px solid #ff5a7a!important;background:rgba(255,60,90,.15)!important;color:#ffc2cd!important;font:inherit;font-weight:600;cursor:pointer}
.dangerBtn:disabled{opacity:.45;cursor:not-allowed}
#cfDlg{max-width:min(460px,calc(100vw - 24px));width:100%;border:1px solid var(--ln);border-radius:18px;background:linear-gradient(180deg,#1f1530,#160f1f);color:var(--tx);padding:18px 18px 16px}
#cfDlg::backdrop{background:rgba(5,2,10,.7);backdrop-filter:blur(3px)}
#cfDlg h2{margin:0 0 8px}
#cfDlg input#zTxt{width:100%;min-height:44px;margin-top:6px;padding:0 12px;border-radius:12px;border:1px solid var(--ln);background:#0b0710;color:var(--tx);font:inherit;font-size:16px;letter-spacing:2px}
.cfgT{width:100%;border-collapse:collapse;margin:10px 0;font-size:14px}.cfgT th,.cfgT td{padding:8px 6px;border-bottom:1px solid #ffffff14;text-align:left}.cfgT th{color:var(--mut2,#c4b8d8);font-weight:600}
.warnTxt{color:#ffc2cd}
#cfgBtn{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;margin-top:6px;padding:0 14px;border-radius:14px;border:0;background:none;color:inherit;font:inherit;cursor:pointer}
#cfgBtn:hover{background:rgba(255,255,255,.06)}
`;document.head.appendChild(st);
})();

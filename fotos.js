/* Parte B · 5 — Foto/print opcional na ficha do item.
   - Foto do app: só material próprio ou aberto, com crédito (lista FOTOS abaixo, vazia por enquanto).
   - Seu print: você anexa do celular; fica só neste aparelho (IndexedDB), reduzido para no máx. 1280 px.
   - Antispoiler: fora do nível "Resposta", a foto aparece borrada até você tocar. */
(()=>{
const FOTOS={/* "id-do-ponto": {src:"fotos/arquivo.webp", credito:"Autor · licença", link:"https://..."} */};
const ic=n=>window.icon?icon(n):"";
const hx=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let dbp=null;const db=()=>dbp||(dbp=new Promise((ok,er)=>{const r=indexedDB.open("rota100",1);r.onupgradeneeded=()=>r.result.createObjectStore("fotos");r.onsuccess=()=>ok(r.result);r.onerror=()=>er(r.error)}));
const tx=(m,f)=>db().then(d=>new Promise((ok,er)=>{const t=d.transaction("fotos",m);const s=t.objectStore("fotos");const r=f(s);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>er(t.error)}));
const get=id=>tx("readonly",s=>s.get(id)).catch(()=>null),put=(id,v)=>tx("readwrite",s=>s.put(v,id)),del=id=>tx("readwrite",s=>s.delete(id));
function reduzir(file){return new Promise((ok,er)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{const k=Math.min(1,1280/Math.max(im.width,im.height));
 const c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
 c.toBlob(b=>b?ok(b):er(new Error("falha")),"image/jpeg",.82)};im.onerror=()=>{URL.revokeObjectURL(u);er(new Error("Imagem inválida"))};im.src=u})}
let url=null;
async function preencher(slot){
 const id=slot.dataset.pid;if(!id)return;if(url){URL.revokeObjectURL(url);url=null}
 const app=FOTOS[id],minha=await get(id);const spoiler=(S.fLvl||"destino")!=="resposta";
 let src=null,cred="";
 if(minha&&minha.blob){url=URL.createObjectURL(minha.blob);src=url;cred="Seu print · só neste aparelho"}
 else if(app){src=app.src;cred=app.link?`<a href="${hx(app.link)}" target="_blank" rel="noopener">${hx(app.credito)}</a>`:hx(app.credito)}
 const og=(window.FOTOS_OGM||[]).includes(id);
 if(!src){slot.innerHTML=`<div class="fotoVazia">${og?"":`<span>${ic("image")} Sem foto deste ponto ainda.</span>`}<label class="ghost fotoAdd">${ic("camera")} Adicionar seu print<input type="file" accept="image/*" hidden></label></div>`}
 else{slot.innerHTML=`<figure class="fotoBox ${spoiler?"fbBlur":""}"><img src="${src}" alt="Foto do local do item" loading="lazy">${spoiler?`<button type="button" class="fotoVer">${ic("eye")} Ver foto (pode mostrar o local)</button>`:""}<figcaption>${cred}</figcaption></figure>
  <div class="fotoAcoes">${minha?`<label class="ghost fotoAdd">${ic("camera")} Trocar print<input type="file" accept="image/*" hidden></label><button type="button" class="ghost fotoDel">${ic("trash-2")} Remover print</button>`:`<label class="ghost fotoAdd">${ic("camera")} Usar meu print<input type="file" accept="image/*" hidden></label>`}</div>`}
 const v=slot.querySelector(".fotoVer");if(v)v.onclick=()=>{slot.querySelector(".fotoBox").classList.remove("fbBlur");v.remove()};
 const inp=slot.querySelector("input[type=file]");if(inp)inp.onchange=async()=>{const f=inp.files[0];if(!f)return;
  if(!/^image\//.test(f.type)){alert("Escolha uma imagem.");return}
  try{const b=await reduzir(f);await put(id,{blob:b,em:Date.now()});preencher(slot)}catch(e){slot.insertAdjacentHTML("beforeend",`<p class="fotoErr">Não deu para usar essa imagem. Tente outra.</p>`)}};
 const d=slot.querySelector(".fotoDel");if(d)d.onclick=async()=>{if(!confirm("Remover seu print deste item?"))return;await del(id);preencher(slot)};
}
const fi=document.getElementById("ficha");
if(fi)new MutationObserver(()=>{const s=fi.querySelector(".fotoSlot:not([data-ok])");if(s){s.dataset.ok="1";preencher(s)}}).observe(fi,{childList:true,subtree:true});
/* mudar o nível de spoiler na ficha refaz a foto */
document.addEventListener("click",e=>{if(e.target.closest("#ficha [data-lv]"))setTimeout(()=>{const s=fi.querySelector(".fotoSlot");if(s)preencher(s)},50)});
window.R100&&(window.R100.fotos={get,put,del});
const st=document.createElement("style");st.textContent=`
.fotoSlot{margin-top:10px}
.fotoVazia{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;border:1px dashed #ffffff2b;border-radius:12px;color:var(--mut2,#c4b8d8);font-size:14px}
.fotoAdd{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--ln);font-weight:600;font-size:14px;cursor:pointer;color:var(--tx)}
.fotoBox{position:relative;margin:0;border-radius:12px;overflow:hidden;border:1px solid var(--ln);background:#0b0710}
.fotoBox img{display:block;width:100%;max-height:52vh;object-fit:contain}
.fotoBox.fbBlur img{filter:blur(18px) brightness(.6)}
.fotoVer{position:absolute;inset:0;margin:auto;height:48px;width:max-content;max-width:90%;padding:0 16px;border-radius:12px;border:1px solid #fff5;background:#0b0710cc;color:#fff;font:inherit;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:8px}
.fotoBox figcaption{padding:6px 10px;font-size:12.5px;color:var(--mut2,#c4b8d8)}
.fotoBox figcaption a{color:#22e3cf}
.fotoAcoes{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
.fotoErr{color:#ff9db0;font-size:13px}
`;document.head.appendChild(st);
})();

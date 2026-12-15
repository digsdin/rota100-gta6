{
const nz=t=>(t||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const hx=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const CAT={e:"🥚",c:"🔐",w:"🔫",m:"📖"};
const IT=[];
const add=(c,n,loc,code,go,el)=>IT.push({c,n,loc,code,go,el,k:c+"|"+n});
document.querySelectorAll("#eggs .egg").forEach(e=>{const s=e.querySelector(".eh span");add("e",e.querySelector(".eh b").textContent,(s?s.textContent:"")+" · "+e.querySelector(".ed").textContent,"","eggs",e)});
document.querySelectorAll("#db-cod .crow").forEach(r=>{const c=r.querySelector(".cc");if(!c||c.textContent==="—")return;const sm=r.querySelector("small");add("c",r.querySelector("b").textContent,sm?sm.textContent:"",c.textContent,"db:cod",r)});
document.querySelectorAll("#db-mag .crow").forEach(r=>{const s=r.querySelector("small");add("m",r.querySelector("b").textContent,s?s.textContent:"","","db:mag",r)});
document.querySelectorAll('#ordem .tl[data-tt="w"]').forEach(r=>{const s=r.querySelector("small");add("w",r.querySelector("b").textContent,s?s.textContent:"","","ordem",r)});
const OB=[...document.querySelectorAll("#ordem .tl")].map(l=>({t:l.querySelector("input").dataset.t,b:nz(l.querySelector("b").textContent)}));
IT.forEach(it=>{if(it.c==="w"){const i=it.el.querySelector("input");if(i)it.t=i.dataset.t;return}const n=nz(it.n);const o=OB.find(o=>o.b===n||(n.length>5&&o.b.includes(n))||(o.b.length>5&&n.includes(o.b)));if(o)it.t=o.t});
let F={},N=[];
try{F=JSON.parse(localStorage.getItem("gta6found")||"{}");N=JSON.parse(localStorage.getItem("gta6custom")||"[]");if(!Array.isArray(N))N=[]}catch(e){}
const svF=()=>{try{localStorage.setItem("gta6found",JSON.stringify(F))}catch(e){}},svN=()=>{try{localStorage.setItem("gta6custom",JSON.stringify(N))}catch(e){}};
const isF=it=>it.t!=null?!!(S.t&&S.t[it.t]):!!F[it.k];
function setF(it,v){if(v)F[it.k]=1;else delete F[it.k];svF();if(it.t!=null){S.t=S.t||{};S.t[it.t]=v;save();drawT()}}
let pf="all",hide=0;
function draw(){
 IT.forEach(it=>{if(it.c!=="w")it.el.classList.toggle("fnd",isF(it))});
 const pc=document.getElementById("pCnt");if(!pc)return;pc.textContent=Object.keys(CAT).map(c=>{const a=IT.filter(i=>i.c===c);return CAT[c]+" "+a.filter(isF).length+"/"+a.length}).join(" · ");
 const q=nz(document.getElementById("pQ").value.trim());
 const L=IT.map((it,i)=>[it,i]).filter(([it])=>(pf==="all"||it.c===pf)&&!(hide&&isF(it))&&(q.length<2||casa(q,it.n+" "+it.loc+" "+it.code)));
 document.getElementById("pL").innerHTML=L.length?L.map(([it,i])=>`<div class="pr ${isF(it)?"d":""}"><span>${CAT[it.c]}</span><div><b>${hx(it.n)}</b><small>${hx(it.loc)}</small>${it.code?`<small>Código: <code>${hx(it.code)}</code></small>`:""}</div>${(window.MGIDS||{})[it.n.trim()]?`<button class="ghost" data-pm="${i}" title="Ver no mapa">📍</button>`:""}<button class="ghost" data-pg="${i}">Guia</button><button class="go" data-pk="${i}">${isF(it)?"↺":"✓"}</button></div>`).join(""):'<div class="mut">Nada encontrado.</div>';
 document.getElementById("pN").innerHTML=N.map((n,i)=>`<div class="pn2"><span>${hx(n.t||"")}</span><button class="ghost" data-nd="${i}">Apagar</button></div>`).join("")||'<div class="mut">Nenhuma nota ainda. Anote dicas suas, ex.: cofre atrás do posto.</div>';}
const P=document.getElementById("mgenie");
P.addEventListener("click",e=>{const pm=e.target.closest("[data-pm]");if(pm){const id=window.MGIDS[IT[+pm.dataset.pm].n.trim()],f=document.getElementById("mgF");f.src="https://mapgenie.io/grand-theft-auto-6/maps/leonida?embed=light&locationIds="+id;f.scrollIntoView({behavior:"smooth",block:"start"});return}
 const k=e.target.closest("[data-pk]"),g=e.target.closest("[data-pg]"),d=e.target.closest("[data-nd]"),f=e.target.closest("[data-pf]");
 if(k){const it=IT[+k.dataset.pk];setF(it,!isF(it));draw()}
 if(g){const it=IT[+g.dataset.pg],[v,t]=it.go.split(":");document.querySelector(`[data-v="${v}"]`).click();if(t){const b=document.querySelector(`[data-db="${t}"]`);if(b)b.click()}setTimeout(()=>it.el.scrollIntoView({block:"center"}),100)}
 if(d){N.splice(+d.dataset.nd,1);svN();draw()}
 if(f){if(f.dataset.pf==="hide"){hide=!hide;f.classList.toggle("on",hide);f.textContent=hide?"Mostrar achados":"Ocultar achados"}else{pf=f.dataset.pf;P.querySelectorAll("[data-pf]:not([data-pf=hide])").forEach(x=>x.classList.toggle("on",x===f))}draw()}});
document.getElementById("pQ").oninput=draw;
document.getElementById("pNa").onclick=()=>{const t=document.getElementById("pNt");if(!t.value.trim())return;N.push({id:Date.now(),t:t.value.trim()});t.value="";svN();draw()};
document.getElementById("ordem").addEventListener("change",draw);
draw();
}

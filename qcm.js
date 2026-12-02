// ===== qcm.js : pages des cours et des QCM (les questions sont dans modules.js) =====

// ----- style -----
(function(){
  const st=document.createElement("style");
  st.textContent=`
.qm-head{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.qm-head h2{font-size:20px}
.qm-back{width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--text);font-size:18px;cursor:pointer;flex-shrink:0}
.qm-card{background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden;margin-bottom:14px}
.qm-ill{height:110px;position:relative;background:radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--c) 28%,var(--card)),var(--card))}
.qm-ill svg{width:100%;height:100%;fill:none;stroke:var(--c);stroke-width:2;stroke-linecap:round}
.qm-badge{position:absolute;top:10px;right:10px;font-size:10px;font-weight:700;padding:4px 10px;border-radius:12px;background:var(--bg);color:var(--text)}
.qm-body{padding:16px}
.qm-body h3{font-size:18px}
.qm-meta{color:var(--muted);font-size:13px;margin:8px 0 12px}
.qm-bar{height:5px;border-radius:5px;background:var(--line);overflow:hidden}
.qm-bar i{display:block;height:100%;background:var(--c)}
.qm-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px;font-size:12px;font-weight:600;color:var(--c)}
.qm-btn{padding:8px 14px;border-radius:20px;border:1px solid var(--line);background:transparent;color:var(--text);font-size:12px;font-weight:600;cursor:pointer}
.qm-btn.main{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.qm-q{font-size:18px;line-height:1.35;margin-bottom:6px}
.qm-lab{font-size:11px;font-weight:700;letter-spacing:.5px;color:#22c55e;margin:12px 0 0}
.qm-opt{display:flex;gap:12px;align-items:flex-start;padding:14px;border:1px solid var(--line);border-radius:16px;margin-top:10px;cursor:pointer;background:var(--bg)}
.qm-opt.on{border-color:var(--accent)}
.qm-opt.ok{background:rgba(34,197,94,.18);border-color:#22c55e}
.qm-opt.ko{background:rgba(239,68,68,.18);border-color:#ef4444}
.qm-opt em{display:block;font-size:12px;color:var(--muted);margin-top:6px;font-style:italic;font-weight:400}
.qm-dot{width:22px;height:22px;border-radius:50%;border:2px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;color:#fff}
.qm-opt.on .qm-dot{border-color:var(--accent);background:var(--accent)}
.qm-opt.ok .qm-dot{background:#22c55e;border-color:#22c55e}
.qm-opt.ko .qm-dot{background:#ef4444;border-color:#ef4444}`;
  document.head.appendChild(st);
})();

// ----- outils -----
let QS=null;
const $m=()=>document.getElementById("page-module");
const refQ=(mod,c,q)=>mod.id+"-"+c.id+"-"+q.id;
function entete(titre,sous,retour){
  return `<div class="qm-head"><button class="qm-back" onclick="${retour}">←</button><div><h2>${esc(titre)}</h2><p class="small-note" style="margin:0">${sous}</p></div></div>`;
}
async function fait(mod){
  const s=new Set();
  try{
    const {data}=await sb.from("points_log").select("ref").eq("type","qcm").like("ref",mod.id+"-%");
    (data||[]).forEach(r=>s.add(r.ref));
  }catch(e){}
  return s;
}

// ----- page du module (liste des cours) -----
function openModule(nom){
  document.getElementById("page-dash").classList.add("hidden");
  $m().classList.remove("hidden");
  rendreModule(nom);
}
async function rendreModule(nom){
  const mod=MODULES_QCM[nom];
  if(!mod){
    $m().innerHTML=entete(nom,"","goDash()")+'<div class="card"><p class="small-note">Les questions de ce module arrivent bientôt.</p></div>';
    return;
  }
  const done=await fait(mod);
  let h=entete(nom,mod.cours.length+" cours","goDash()");
  if(!mod.cours.length) h+='<div class="card"><p class="small-note">Les cours de ce module arrivent bientôt.</p></div>';
  mod.cours.forEach(c=>{
    const n=c.questions.length, d=c.questions.filter(q=>done.has(refQ(mod,c,q))).length, p=n?Math.round(d*100/n):0;
    const badge=(d>0&&d<n)?'<span class="qm-badge">EN COURS</span>':(d===n&&n>0?'<span class="qm-badge">TERMINÉ</span>':"");
    h+=`<div class="qm-card" style="--c:${mod.couleur}">
      <div class="qm-ill">${badge}<svg viewBox="0 0 200 100"><path d="M20 80Q100 0 180 80" opacity=".9"/><path d="M35 80Q100 18 165 80" opacity=".7"/><path d="M50 80Q100 36 150 80" opacity=".5"/><path d="M65 80Q100 54 135 80" opacity=".3"/></svg></div>
      <div class="qm-body"><h3>${esc(c.titre)}</h3>
        <p class="qm-meta">📖 ${d} / ${n} questions</p>
        <div class="qm-bar"><i style="width:${p}%"></i></div>
        <div class="qm-foot"><span>${p} % complété</span><span>
          ${d>0?`<button class="qm-btn" onclick="demarrer('${esc(nom)}','${c.id}',true)">↻ Recommencer</button> `:""}
          <button class="qm-btn main" onclick="demarrer('${esc(nom)}','${c.id}',false)">${d>0&&d<n?"Continuer":"Commencer"}</button>
        </span></div></div></div>`;
  });
  $m().innerHTML=h;
}

// ----- les QCM -----
async function demarrer(nom,cid,recommencer){
  const mod=MODULES_QCM[nom], c=mod.cours.find(x=>x.id===cid);
  let idx=0;
  if(!recommencer){
    const done=await fait(mod);
    const i=c.questions.findIndex(q=>!done.has(refQ(mod,c,q)));
    idx=i<0?0:i;
  }
  QS={nom,mod,c,idx,sel:new Set(),valide:false,score:0};
  rendreQuestion();
}
function rendreQuestion(){
  const {nom,c,idx,sel,valide}=QS, q=c.questions[idx];
  const multi=q.options.filter(o=>o.ok).length>1;
  let h=entete(c.titre,`Question ${idx+1} / ${c.questions.length}`,`rendreModule('${esc(nom)}')`);
  h+=`<div class="card" style="margin-top:0"><h3 class="qm-q">${esc(q.texte)}</h3>`;
  if(multi&&!valide) h+='<p class="small-note">Plusieurs réponses possibles.</p>';
  if(valide) h+='<p class="qm-lab">● CORRECTION</p>';
  q.options.forEach((o,i)=>{
    const ch=sel.has(i); let cl="qm-opt", pic="";
    if(valide){ if(o.ok){cl+=" ok";pic="✓";} else if(ch){cl+=" ko";pic="✕";} }
    else if(ch) cl+=" on";
    h+=`<div class="${cl}" onclick="choisir(${i})"><span class="qm-dot">${pic}</span><div><b>${esc(o.t)}</b>${valide&&o.exp?`<em>${esc(o.exp)}</em>`:""}</div></div>`;
  });
  h+=valide
    ? `<button class="btn" onclick="suivant()">${idx<c.questions.length-1?"Question suivante →":"Terminer"}</button>`
    : '<button class="btn" onclick="valider()">Valider</button>';
  $m().innerHTML=h+"</div>";
}
function choisir(i){
  if(QS.valide) return;
  const q=QS.c.questions[QS.idx];
  if(q.options.filter(o=>o.ok).length>1){ QS.sel.has(i)?QS.sel.delete(i):QS.sel.add(i); }
  else QS.sel=new Set([i]);
  rendreQuestion();
}
function valider(){
  if(QS.sel.size===0){ alert("Choisis au moins une réponse."); return; }
  const q=QS.c.questions[QS.idx];
  const bonnes=q.options.map((o,i)=>o.ok?i:-1).filter(i=>i>=0);
  if(bonnes.length===QS.sel.size && bonnes.every(i=>QS.sel.has(i))) QS.score++;
  QS.valide=true;
  if(typeof gagnerPoints==="function" && user) gagnerPoints("qcm",refQ(QS.mod,QS.c,q)); // +1 point (une seule fois par question)
  rendreQuestion();
}
function suivant(){
  if(QS.idx<QS.c.questions.length-1){ QS.idx++; QS.sel=new Set(); QS.valide=false; rendreQuestion(); return; }
  const n=QS.c.questions.length;
  $m().innerHTML=entete(QS.c.titre,"Terminé","rendreModule('"+esc(QS.nom)+"')")+
    `<div class="card" style="margin-top:0;text-align:center"><div class="score-big"><span>${QS.score} / ${n}</span><small>bonnes réponses</small></div>
    <button class="btn" onclick="demarrer('${esc(QS.nom)}','${QS.c.id}',true)">↻ Recommencer</button>
    <button class="btn" style="background:var(--btn2);color:var(--text)" onclick="rendreModule('${esc(QS.nom)}')">Retour aux cours</button></div>`;
}

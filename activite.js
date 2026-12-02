// ===== activite.js : graphe d'activité des 7 derniers jours =====
// Activité = QCM + examens + résumés (chaque ligne du journal des points compte pour 1).
(function(){
  const st=document.createElement("style");
  st.textContent=`
.act-in{padding:16px}
.act-bars{display:flex;align-items:stretch;gap:8px;height:150px}
.act-col{flex:1;display:flex;flex-direction:column;align-items:center;min-width:0}
.act-v{font-size:11px;font-weight:700;min-height:16px}
.act-wrap{flex:1;min-height:0;width:100%;display:flex;align-items:flex-end;justify-content:center}
.act-bar{width:100%;max-width:34px;border-radius:8px 8px 4px 4px;background:color-mix(in srgb,var(--accent) 45%,var(--card))}
.act-col.today .act-bar{background:var(--accent)}
.act-l{font-size:11px;color:var(--muted);margin-top:6px;text-transform:capitalize}
.act-col.today .act-l{color:var(--text);font-weight:700}
.act-sum{margin-top:14px;font-size:12px;color:var(--muted);text-align:center}`;
  document.head.appendChild(st);

  // place le bloc dans le dashboard, juste avant "Classement"
  const ancre=document.getElementById("my-score-line");
  if(ancre){
    const tete=ancre.closest(".exam-box").previousElementSibling;
    tete.insertAdjacentHTML("beforebegin",
      '<div class="exam-head"><h2 class="sec" style="margin:0;">📈 Activité</h2><span class="small-note" style="margin:0">7 derniers jours</span></div>'+
      '<div class="exam-box"><div class="act-in" id="act-chart"></div></div>');
  }
})();

async function chargerActivite(){
  if(!user) return;
  const el=document.getElementById("act-chart");
  if(!el) return;
  try{
    const {data,error}=await sb.rpc("activite_7j");
    if(error) throw new Error(error.message);
    const map={};
    (data||[]).forEach(r=>{ map[r.jour]={nb:Number(r.nb),p:Number(r.points)}; });
    const jours=[];
    for(let i=6;i>=0;i--){
      const d=new Date(); d.setDate(d.getDate()-i);
      const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
      const v=map[k]||{nb:0,p:0};
      jours.push({lab:d.toLocaleDateString("fr-FR",{weekday:"short"}).replace(".",""),nb:v.nb,p:v.p,auj:i===0});
    }
    const max=Math.max(1,...jours.map(j=>j.nb));
    const total=jours.reduce((a,j)=>a+j.nb,0), tp=jours.reduce((a,j)=>a+j.p,0), actifs=jours.filter(j=>j.nb>0).length;
    el.innerHTML='<div class="act-bars">'+jours.map(j=>
      `<div class="act-col${j.auj?" today":""}" title="${j.nb} activité(s) · ${j.p} pt(s)"><span class="act-v">${j.nb||""}</span><div class="act-wrap"><div class="act-bar" style="height:${j.nb?Math.max(8,Math.round(j.nb*100/max)):3}%"></div></div><span class="act-l">${j.lab}</span></div>`
    ).join("")+`</div><p class="act-sum">${total} activité${total>1?"s":""} · ${tp} pt${tp>1?"s":""} · ${actifs}/7 jours actifs</p>`;
  }catch(e){
    console.error("Activité :",e.message);
    el.innerHTML='<p class="small-note">Activité indisponible pour le moment.</p>';
  }
}

// le graphe se met à jour en même temps que le score (connexion, après chaque QCM)
const _chargerScoreSansGraphe=chargerScore;
chargerScore=function(){ _chargerScoreSansGraphe(); chargerActivite(); };
if(typeof user!=="undefined" && user) chargerActivite();

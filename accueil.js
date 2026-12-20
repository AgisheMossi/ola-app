const up=()=>{const m=W.filter(w=>(S.box[w[0]]||0)>=4).length;return S.ob&&+S.ob.lvl<2&&m>=Math.ceil(W.length*.8)?`<button class="btn" id="lu" style="margin:0 0 12px">🚀 Passer au niveau suivant</button>`:""};
function learn(){if(!SK){SK=1;skel();setTimeout(()=>{if(tab==="learn")learn()},650);return}
 const n=Object.keys(done).length;
 $("#view").innerHTML=`<h2>Votre parcours</h2>${up()}<div class="card"><h3>Objectif du jour · ${S.goal} min</h3>${S.ob?`<div class="mute">Je pratique pour ${WHY[S.ob.why]} · niveau ${LVL[S.ob.lvl].toLowerCase()} · ${W.length} mots.</div>`:""}<div class="mute">${n} activité(s) sur 4 terminée(s) · 🔥 ${S.streak} jour(s)<br>🧠 ${W.filter(w=>(S.box[w[0]]||0)>=4).length} maîtrisé(s) · ${W.filter(w=>w[0] in S.box&&S.box[w[0]]<2).length} à revoir</div><div class="bar"><i style="width:${n*25}%"></i></div></div>`+
 [["cards","🃏","Vocabulaire","Mots illustrés avec audio"],["quiz","❓","Quiz express","5 mots, les plus fragiles d’abord"],["talk","💬","Au café","Dialogue guidé en 3 répliques"],["voice","🎙️","Prononciation","Écoutez puis répétez"],["ex","✍️","Exercices","Dictée et phrases à remettre en ordre"]]
 .sort((a,b)=>((S.ob?.how||[]).includes(b[0])?1:0)-((S.ob?.how||[]).includes(a[0])?1:0)).map(l=>`<button class="lesson" data-t="${l[0]}"><span class="ic">${l[1]}</span><span><h3>${l[2]}</h3><span class="mute">${l[3]}</span>${done[l[0]]?' <b style="color:var(--ok)">✓</b>':""}</span></button>`).join("");
 document.querySelectorAll(".lesson").forEach(b=>b.onclick=()=>{location.href=PG[b.dataset.t]});
 if($("#lu"))$("#lu").onclick=()=>{S.ob.lvl=String(+S.ob.lvl+1);save();setLang(LK)};
}
function render(){learn()}
boot("learn");

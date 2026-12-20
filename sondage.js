const SQ=[{k:"lang",t:"Quelle langue veux-tu apprendre ?",o:[["es","🇪🇸 Espagnol"],["en","🇬🇧 Anglais"],["it","🇮🇹 Italien"]]},
{k:"why",t:"Pourquoi apprendre cette langue ?",o:[["trip","✈️ Voyager"],["work","💼 Mon travail"],["study","🎓 Mes études"],["fun","🎬 Culture et loisirs"],["people","👪 Parler avec mes proches"]]},
{k:"lvl",t:"Quel est ton niveau ?",o:[["0","🌱 Débutant complet"],["1","🙂 Je connais quelques mots"],["2","💬 Je me débrouille"],["3","🚀 Intermédiaire"]]},
{k:"how",t:"Comment aimes-tu apprendre ?",m:1,o:[["cards","🃏 Flashcards"],["quiz","❓ Quiz"],["talk","💬 Dialogues"],["voice","🎙️ Prononciation"]]},
{k:"goal",t:"Combien de temps par jour ?",o:[["5","5 min · détente"],["10","10 min · régulier"],["20","20 min · motivé"],["30","30 min · intensif"]]}];
let sa={},sn=0;
function startSurvey(){sa={lang:LK,how:[]};sn=0;show("survey");drawSurvey()}
function drawSurvey(){
 if(sn>=SQ.length)return finishSurvey();
 const q=SQ[sn],cur=sa[q.k];
 $("#survey").innerHTML=`<div class="hd" style="padding:14px 20px 0"><button class="link" id="sb2" aria-label="Retour" ${sn?"":"style=visibility:hidden"}>←</button><span class="mute">${sn+1} / ${SQ.length}</span><button class="link" id="sk">Passer</button></div><div class="bar" style="margin:10px 20px 0"><i style="width:${(sn+1)/SQ.length*100}%"></i></div><div style="flex:1;overflow:auto;padding:20px"><h2>${q.t}</h2>${q.o.map(o=>`<button class="opt ${(q.m?(cur||[]).includes(o[0]):cur==o[0])?"sel":""}" data-v="${o[0]}">${o[1]}</button>`).join("")}</div>${q.m?`<div style="padding:0 20px 20px"><button class="btn" id="nx2">Continuer</button></div>`:""}`;
 $("#sb2").onclick=()=>{sn--;drawSurvey()};
 $("#sk").onclick=()=>{sn++;drawSurvey()};
 document.querySelectorAll("#survey .opt").forEach(b=>b.onclick=()=>{const v=b.dataset.v;
  if(q.m){const a=sa[q.k]=sa[q.k]||[],x=a.indexOf(v);x<0?a.push(v):a.splice(x,1);b.classList.toggle("sel",x<0)}
  else{sa[q.k]=v;document.querySelectorAll("#survey .opt").forEach(o=>o.classList.toggle("sel",o===b));setTimeout(()=>{sn++;drawSurvey()},260)}});
 if(q.m)$("#nx2").onclick=()=>{sn++;drawSurvey()};
}
function finishSurvey(){
 S.ob={lang:sa.lang||LK,why:sa.why||"fun",lvl:sa.lvl||"0",how:sa.how&&sa.how.length?sa.how:["cards","quiz","talk","voice"],goal:+(sa.goal||S.goal)};S.goal=S.ob.goal;save();
 const L=LANGS[S.ob.lang];
 $("#survey").innerHTML=`<div style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:24px"><h2>Ton parcours est prêt ${L.f}</h2><div class="card"><div class="mute">Langue</div><h3>${cap(L.n)}</h3><div class="mute" style="margin-top:10px">Objectif</div><h3>${S.goal} min par jour, pour ${WHY[S.ob.why]}</h3><div class="mute" style="margin-top:10px">Niveau</div><h3>${LVL[S.ob.lvl]}</h3></div><button class="btn" id="st">Commencer</button></div>`;
 $("#st").onclick=()=>{setLang(S.ob.lang);location.href="accueil.html"};
}
function render(){}
startSurvey();

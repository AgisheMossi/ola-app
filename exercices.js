let mode=0;
function render(){shell()}
function shell(){
 $("#view").innerHTML=`<h2>Exercices</h2><div class="seg" id="sgx"><b style="width:calc((100% - 6px)/2);transform:translateX(${mode*100}%)"></b><button data-m="0" class="${mode?"":"on"}">Dictée</button><button data-m="1" class="${mode?"on":""}">Phrases</button></div><div id="ex" style="margin-top:16px"></div>`;
 document.querySelectorAll("#sgx button").forEach(b=>b.onclick=()=>{mode=+b.dataset.m;$("#sgx b").style.transform=`translateX(${mode*100}%)`;document.querySelectorAll("#sgx button").forEach(x=>x.classList.toggle("on",x===b));mode?ordre():dictee()});
 mode?ordre():dictee()}
function fin(ok,n,again){$("#ex").innerHTML=`<div class="card"><div class="big">${ok} / ${n}</div></div><button class="btn" id="rj">Rejouer</button>`;$("#rj").onclick=again}
function dictee(){
 const q=sh(W).sort((a,b)=>((S.due[a[0]]||"")>TD?1:0)-((S.due[b[0]]||"")>TD?1:0)).slice(0,5);let i=0,ok=0;
 const draw=()=>{if(i>=q.length)return fin(ok,q.length,dictee);const w=q[i];
  $("#ex").innerHTML=`<div class="mute">Écoutez, puis écrivez le mot en ${LG().n}. (${i+1} / ${q.length})</div><button class="btn alt" id="pl" style="margin:12px 0">🔊 Écouter</button><input class="field" id="an" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Votre réponse"><button class="btn" id="ck">Vérifier</button><div id="fb" role="status" aria-live="polite" class="mute" style="margin-top:12px"></div>`;
  say(w[0]);$("#pl").onclick=()=>say(w[0]);
  $("#ck").onclick=()=>{const good=norm0($("#an").value.trim())===norm0(w[0]);if(good)ok++;grade(w,good);$("#fb").textContent=(good?"✓ Correct : ":"✗ C’était : ")+w[0]+" ("+w[1]+")";$("#ck").textContent="Suivant";$("#ck").onclick=()=>{i++;draw()}};
  $("#an").onkeydown=e=>{if(e.key==="Enter")$("#ck").click()};$("#an").focus()};
 draw()}
function ordre(){
 const q=sh(P).slice(0,4);let i=0,ok=0;
 const draw=()=>{if(i>=q.length)return fin(ok,q.length,ordre);const p=q[i],words=p[0].split(" "),pool=sh(words.map((x,k)=>[x,k])),ans=[];
  const paint=()=>{$("#ex").innerHTML=`<div class="mute">Remettez la phrase dans l’ordre : « ${p[1]} » (${i+1} / ${q.length})</div><div class="card" style="min-height:64px;margin-top:12px;display:flex;flex-wrap:wrap;gap:8px">${ans.map((a,k)=>`<button class="opt" style="width:auto;margin:0" data-a="${k}">${a[0]}</button>`).join("")}</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">${pool.filter(x=>!ans.includes(x)).map(x=>`<button class="opt" style="width:auto;margin:0" data-p="${x[1]}">${x[0]}</button>`).join("")}</div><button class="btn" id="ck">Vérifier</button><div id="fb" role="status" aria-live="polite" class="mute" style="margin-top:12px"></div>`;
   document.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{ans.push(pool.find(x=>x[1]===+b.dataset.p));paint()});
   document.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{ans.splice(+b.dataset.a,1);paint()});
   $("#ck").onclick=()=>{const good=ans.length===words.length&&ans.map(a=>a[0]).join(" ")===p[0];if(good){ok++;addXp(5)}$("#fb").textContent=(good?"✓ Correct : ":"✗ La phrase : ")+p[0];$("#ck").textContent="Suivant";$("#ck").onclick=()=>{i++;draw()}}};
  paint()};
 draw()}
boot("ex");

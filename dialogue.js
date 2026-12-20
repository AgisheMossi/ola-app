function talk(){
 let i=0;const log=[];
 const draw=()=>{
  const s=D[i];const msgs=log.map(m=>`<div class="bub ${m.r?"r":"l"}">${m.es}<small>${m.fr}</small></div>`).join("");
  let body=msgs;
  if(i<D.length){body+=`<div class="bub l">${s[0]} <button class="link" id="ln">🔊</button><small>${s[1]}</small></div>`}
  else{done.talk=1;body+=`<div class="card center">Dialogue réussi ! Vous avez commandé un café.</div>`}
  $("#view").innerHTML=`<h2>Au café ☕</h2>${body}`+(i<D.length?`<div class="mute" style="margin:14px 0 8px">Choisissez votre réponse :</div>`+sh(s[2]).map((r,k)=>`<button class="opt" data-k="${s[2].indexOf(r)}">${r[0]}<br><span class="mute">${r[1]}</span></button>`).join(""):`<button class="btn" id="re">Recommencer</button>`);
  if($("#ln"))$("#ln").onclick=()=>say(s[0]);
  if($("#re"))$("#re").onclick=talk;
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const r=s[2][b.dataset.k];
   if(r[2]){log.push({es:s[0],fr:s[1]},{es:r[0],fr:r[1],r:1});addXp(10);say(r[0]);i++;draw()}
   else{b.classList.add("ko");b.disabled=true}});
 };draw();
}
function render(){talk()}
boot("talk");

function quiz(){
 const q=sh(W).sort((a,b)=>((S.due[a[0]]||"")>TD?1:0)-((S.due[b[0]]||"")>TD?1:0)||(S.box[a[0]]||0)-(S.box[b[0]]||0)).slice(0,5);let i=0,ok=0;
 const draw=()=>{
  if(i>=q.length){done.quiz=1;addXp(ok*5);$("#view").innerHTML=`<h2>Terminé 🎉</h2><div class="card"><div class="big">${ok} / ${q.length}</div><div class="mute">+${ok*5} XP gagnés.</div></div><button class="btn" id="re">Rejouer</button>`;$("#re").onclick=quiz;return}
  const w=q[i],o=sh([w,...sh(W.filter(x=>x!==w)).slice(0,3)]);
  $("#view").innerHTML=`<h2>Quiz</h2><div class="bar"><i style="width:${i/q.length*100}%"></i></div><div class="mute" style="margin-top:12px">Comment dit-on en ${LG().n} ?</div><div class="big">${w[2]} ${w[1]}</div>`+o.map(x=>`<button class="opt" data-w="${x[0]}">${x[0]}</button>`).join("");
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const good=b.dataset.w===w[0];if(good)ok++;S.box[w[0]]=good?Math.min(5,(S.box[w[0]]||0)+1):0;S.due[w[0]]=dayPlus([0,1,3,7,14,30][S.box[w[0]]]);save();
   document.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(x.dataset.w===w[0])x.classList.add("ok")});if(!good)b.classList.add("ko");say(w[0]);
   setTimeout(()=>{i++;draw()},1100)});
 };draw();
}
function render(){quiz()}
boot("quiz");

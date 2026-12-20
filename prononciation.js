function voice(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 const norm=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zñ ]/g,"").trim();
 $("#view").innerHTML=`<h2>Prononciation</h2><div class="mute" style="margin-bottom:12px">Écoutez, puis répétez au micro. ${SR?"":"Le micro n’est pas disponible sur ce navigateur : l’écoute fonctionne."}</div>`+
 P.map((p,k)=>`<div class="card pron"><div><h3>${p[0]}</h3><span class="mute">${p[1]}</span><div class="score" id="sc${k}"></div></div><button data-l="${k}" aria-label="Écouter">🔊</button>${SR?`<button data-m="${k}" aria-label="Parler">🎙️</button>`:""}</div>`).join("");
 document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>say(P[b.dataset.l][0]));
 document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const k=b.dataset.m,r=new SR;r.lang=LG().t;if(!S.micOk&&!confirm(MIC_MSG))return;S.micOk=true;save();b.classList.add("rec");
  r.onresult=e=>{const h=norm(e.results[0][0].transcript),t=norm(P[k][0]).split(" "),hit=t.filter(x=>h.includes(x)).length,pc=Math.round(hit/t.length*100);
   const s=$("#sc"+k);s.textContent=pc>=75?"✓ Très bien ("+pc+" %)":"À retravailler ("+pc+" %) : j’ai entendu « "+h+" »";s.style.color=pc>=75?"var(--ok)":"var(--ko)";if(pc>=75){addXp(5);done.voice=1}};
  r.onend=()=>b.classList.remove("rec");r.onerror=()=>{b.classList.remove("rec");$("#sc"+k).textContent="Micro refusé ou indisponible."};
  try{r.start()}catch(e){b.classList.remove("rec")}});
}
function render(){voice()}
boot("voice");

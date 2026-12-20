function cards(){
 let i=0,seen=new Set;
 const draw=()=>{const w=W[i];$("#view").innerHTML=`<div class="hd"><h2>Flashcards</h2>${heart(w)}</div><div class="sb" id="sb"><button id="sbi" aria-label="Rechercher">🔍</button><input id="sbq" placeholder="Rechercher un mot"></div><div id="res"></div><div class="mute">Carte ${i+1} sur ${W.length} · niveau ${S.box[w[0]]||0}/5. Touchez pour retourner.</div>
 <div class="flip" id="fl"><div><button class="face" style="width:100%" id="fr"><span class="e">${w[2]}</span>${w[1]}<small>Touchez pour voir la traduction</small></button><div class="face back"><span class="e">${w[2]}</span>${w[0]}<button class="link" id="ls">🔊 Écouter</button></div></div></div>
 <div class="row"><button class="btn alt" id="pv">Précédent</button><button class="btn" id="nx">Suivant</button></div>`;
 $("#fr").onclick=()=>{$("#fl").classList.toggle("f");say(w[0]);if(!seen.has(i)){seen.add(i);addXp(2)}};
 $("#ls").onclick=e=>{e.stopPropagation();say(w[0])};
 $("#hb").onclick=()=>{const k=w[0],x=S.fav.indexOf(k);x<0?S.fav.push(k):S.fav.splice(x,1);$("#hb").classList.toggle("on",x<0);save()};
 $("#sbi").onclick=()=>{const s=$("#sb");s.classList.toggle("open");if(s.classList.contains("open"))setTimeout(()=>$("#sbq").focus(),300)};
 $("#sbq").oninput=e=>{const q=norm0(e.target.value);$("#res").innerHTML=q?W.map((x,k)=>[x,k]).filter(([x])=>norm0(x[0]+" "+x[1]).includes(q)).slice(0,5).map(([x,k])=>`<button class="opt" data-k="${k}">${x[2]} ${x[0]} <span class="mute">· ${x[1]}</span></button>`).join(""):"";$("#res").querySelectorAll("button").forEach(b=>b.onclick=()=>{i=+b.dataset.k;draw()})};
 $("#pv").onclick=()=>{i=(i+W.length-1)%W.length;draw()};
 $("#nx").onclick=()=>{i=(i+1)%W.length;draw();if(seen.size>=6)done.cards=1}};
 draw();
}
function render(){cards()}
boot("cards");

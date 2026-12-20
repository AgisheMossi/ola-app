(function(){
const MS=182*864e5,$=s=>document.querySelector(s);
const ok=()=>S.consent&&Date.now()-S.consent.ts<MS;
function fonts(){if(S.consent&&S.consent.fonts&&!document.getElementById("gf")){const l=document.createElement("link");l.id="gf";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap";document.head.appendChild(l)}}
function close(){const b=$("#cb");if(b)b.remove()}
function set(f){S.consent={fonts:f,ts:Date.now()};save();fonts();close()}
function show(){close();const b=document.createElement("div");b.id="cb";b.className="cb";b.setAttribute("role","dialog");b.setAttribute("aria-label","Cookies et stockage");
b.innerHTML=`<p><b>Votre vie privée</b></p><p class="mute">Ola utilise le stockage local de votre navigateur pour fonctionner (essentiel). Avec votre accord, la police Outfit est chargée depuis Google Fonts, ce qui transmet votre adresse IP à Google. <a href="cookies.html">En savoir plus</a></p><label class="chk"><input type="checkbox" id="cf" ${S.consent&&S.consent.fonts?"checked":""}> Polices Google Fonts</label><button class="btn alt nomag" id="cn">Tout refuser</button><button class="btn alt nomag" id="cs">Enregistrer mon choix</button><button class="btn alt nomag" id="cy">Tout accepter</button>`;
document.body.appendChild(b);$("#cn").onclick=()=>set(false);$("#cy").onclick=()=>set(true);$("#cs").onclick=()=>set($("#cf").checked);$("#cn").focus()}
window.OlaConsent={open:show};
if(ok())fonts();else show();
})();

let W=[["hola","bonjour","👋"],["gracias","merci","🙏"],["agua","eau","💧"],["casa","maison","🏠"],["libro","livre","📖"],["gato","chat","🐱"],["comida","nourriture","🍽️"],["amigo","ami","🤝"],["ciudad","ville","🏙️"],["playa","plage","🏖️"],["tiempo","temps","⏰"],["feliz","heureux","😊"],["aprender","apprendre","📚"],["trabajar","travailler","💻"],["viajar","voyager","✈️"],["ayer","hier","⏪"],["mañana","demain","⏩"],["siempre","toujours","♾️"]];
let P=[["Buenos días","Bonjour (le matin)"],["¿Cómo te llamas?","Comment t’appelles-tu ?"],["Quisiera un café, por favor","Je voudrais un café, s’il vous plaît"],["Me gusta mucho esta ciudad","J’aime beaucoup cette ville"]];
let D=[["¡Hola! ¿Qué desea tomar?","Bonjour ! Que désirez-vous boire ?",[["Quisiera un café, por favor.","Je voudrais un café, s’il vous plaît.",1],["Tengo un gato.","J’ai un chat.",0]]],
["¿Con leche o solo?","Avec du lait ou noir ?",[["Con leche, gracias.","Avec du lait, merci.",1],["Agua playa.","Eau plage.",0]]],
["Son dos euros. ¡Que aproveche!","Ça fait deux euros. Bon appétit !",[["Gracias, ¡adiós!","Merci, au revoir !",1],["No entiendo la casa.","Je ne comprends pas la maison.",0]]]];
let S={pal:"duet",auto:true,box:{},due:{},fav:[],xp:0,streak:0,last:"",log:{},goal:10,sound:true,dark:null};try{Object.assign(S,JSON.parse(localStorage.getItem("ola")||"{}"))}catch(e){}
const TD=new Date().toISOString().slice(0,10);let xp=S.xp,tab="learn",done=S.doneDay===TD?(S.done||{}):{};S.doneDay=TD;const save=()=>{if(window.WIPED)return;try{S.xp=xp;localStorage.setItem("ola",JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const sh=a=>[...a].sort(()=>Math.random()-.5);
function say(t){if(!S.sound)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=LG().t;u.rate=.85;speechSynthesis.speak(u)}catch(e){}}
function addXp(n){if(n){const d=new Date().toISOString().slice(0,10);S.log[d]=(S.log[d]||0)+n;if(S.last!==d){const y=new Date(Date.now()-864e5).toISOString().slice(0,10);S.streak=S.last===y?S.streak+1:1;S.last=d}}xp+=n;if($("#xp"))$("#xp").textContent="⭐ "+xp+" XP";save()}
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on",s.id===id))}
const T=[["learn","🏠","Apprendre"],["cards","🃏","Cartes"],["quiz","❓","Quiz"],["talk","💬","Dialogue"],["voice","🎙️","Voix"],["me","👤","Profil"]];
const LANGS={es:{n:"espagnol",f:"🇪🇸",t:"es-ES",W,P,D},
en:{n:"anglais",f:"🇬🇧",t:"en-GB",W:[["hello","bonjour","👋"],["thank you","merci","🙏"],["water","eau","💧"],["house","maison","🏠"],["book","livre","📖"],["cat","chat","🐱"],["food","nourriture","🍽️"],["friend","ami","🤝"],["city","ville","🏙️"],["beach","plage","🏖️"],["time","temps","⏰"],["happy","heureux","😊"],["learn","apprendre","📚"],["work","travailler","💻"],["travel","voyager","✈️"],["yesterday","hier","⏪"],["tomorrow","demain","⏩"],["always","toujours","♾️"]],
P:[["Good morning","Bonjour (le matin)"],["What’s your name?","Comment t’appelles-tu ?"],["I would like a coffee, please","Je voudrais un café, s’il vous plaît"],["I really like this city","J’aime beaucoup cette ville"]],
D:[["Hello! What would you like to drink?","Bonjour ! Que désirez-vous boire ?",[["I would like a coffee, please.","Je voudrais un café, s’il vous plaît.",1],["I have a cat.","J’ai un chat.",0]]],["With milk or black?","Avec du lait ou noir ?",[["With milk, thank you.","Avec du lait, merci.",1],["Water beach.","Eau plage.",0]]],["That’s two euros. Enjoy!","Ça fait deux euros. Bonne dégustation !",[["Thanks, goodbye!","Merci, au revoir !",1],["I don’t understand the house.","Je ne comprends pas la maison.",0]]]]},
it:{n:"italien",f:"🇮🇹",t:"it-IT",W:[["ciao","salut","👋"],["grazie","merci","🙏"],["acqua","eau","💧"],["casa","maison","🏠"],["libro","livre","📖"],["gatto","chat","🐱"],["cibo","nourriture","🍽️"],["amico","ami","🤝"],["città","ville","🏙️"],["spiaggia","plage","🏖️"],["tempo","temps","⏰"],["felice","heureux","😊"],["imparare","apprendre","📚"],["lavorare","travailler","💻"],["viaggiare","voyager","✈️"],["ieri","hier","⏪"],["domani","demain","⏩"],["sempre","toujours","♾️"]],
P:[["Buongiorno","Bonjour (le matin)"],["Come ti chiami?","Comment t’appelles-tu ?"],["Vorrei un caffè, per favore","Je voudrais un café, s’il vous plaît"],["Mi piace molto questa città","J’aime beaucoup cette ville"]],
D:[["Ciao! Cosa desidera da bere?","Bonjour ! Que désirez-vous boire ?",[["Vorrei un caffè, per favore.","Je voudrais un café, s’il vous plaît.",1],["Ho un gatto.","J’ai un chat.",0]]],["Con latte o nero?","Avec du lait ou noir ?",[["Con latte, grazie.","Avec du lait, merci.",1],["Acqua spiaggia.","Eau plage.",0]]],["Sono due euro. Buon appetito!","Ça fait deux euros. Bon appétit !",[["Grazie, arrivederci!","Merci, au revoir !",1],["Non capisco la casa.","Je ne comprends pas la maison.",0]]]]}};
let LK="es";const LG=()=>LANGS[LK];
const lmEl=$("#lm")||document.createElement("div");
function buildMenu(){lmEl.innerHTML=Object.keys(LANGS).map(k=>`<button data-k="${k}" class="${k===LK?"on":""}">${LANGS[k].f} ${LANGS[k].n[0].toUpperCase()+LANGS[k].n.slice(1)}</button>`).join("");lmEl.querySelectorAll("button").forEach(b=>b.onclick=()=>setLang(b.dataset.k))}
function setLang(k){LK=k;S.lang=k;save();W=LANGS[k].W.slice(0,[6,12,18,18][+(S.ob?.lvl||0)]);P=LANGS[k].P;D=LANGS[k].D;done={};lmEl.hidden=true;if($("#lg"))$("#lg").textContent=LANGS[k].f+" "+LANGS[k].n[0].toUpperCase()+LANGS[k].n.slice(1)+" ▾";buildMenu();SK=0;render()}
if($("#lg"))$("#lg").onclick=e=>{e.stopPropagation();lmEl.hidden=!lmEl.hidden};document.addEventListener("click",()=>{lmEl.hidden=true;const u=$("#um");if(u)u.hidden=true});
buildMenu();
const norm0=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const HP="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z";
const heart=w=>`<button class="heart ${S.fav.includes(w[0])?"on":""}" id="hb" aria-label="Favori"><svg viewBox="0 0 24 24"><defs><clipPath id="hc"><path d="${HP}"/></clipPath></defs><g clip-path="url(#hc)"><rect class="fill" width="24" height="24" fill="#ef4f5a"/></g><path d="${HP}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></button>`;
function applyTheme(){document.documentElement.dataset.pal=S.pal;if(S.auto)delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=S.dark?"dark":"light"}applyTheme();matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>{if(tab==="me")me()});
addXp(0);
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)document.addEventListener("pointermove",e=>{document.querySelectorAll(".btn:not(.nomag)").forEach(b=>{const r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);b.style.transform=Math.abs(dx)<r.width/2+40&&Math.abs(dy)<r.height/2+40?`translate(${dx*.12}px,${dy*.25}px)`:""})});
function skel(){$("#view").innerHTML=`<div class="sk" style="height:34px;width:60%;margin:10px 0 18px"></div><div class="sk" style="height:96px;margin-bottom:12px"></div>`+[1,2,3,4].map(()=>`<div class="sk" style="height:78px;margin-bottom:10px"></div>`).join("")}
const PALS=[["duet","Duet","#4f46e5","#ec7fe0"],["ocean","Océan","#0e7490","#38bdf8"],["sun","Soleil","#ea580c","#f59e0b"],["forest","Forêt","#15803d","#86efac"]];
const WHY={trip:"voyager",work:"mon travail",study:"mes études",fun:"la culture et les loisirs",people:"parler avec mes proches"},LVL=["Débutant complet","Quelques mots","Je me débrouille","Intermédiaire"],cap=s=>s[0].toUpperCase()+s.slice(1);
let SK=0,PER=0;
if(S.lang||S.ob){const k=S.lang||S.ob.lang;LK=k;W=LANGS[k].W.slice(0,[6,12,18,18][+(S.ob?.lvl||0)]);P=LANGS[k].P;D=LANGS[k].D}
/* ---- Navigation entre les pages ---- */
const PG={learn:"accueil.html",cards:"flashcards.html",quiz:"quiz.html",talk:"dialogue.html",voice:"prononciation.html",me:"profil.html",ex:"exercices.html"};
function buildNav(){const nv=$("#nav");nv.setAttribute("aria-label","Navigation principale");nv.innerHTML=T.map(t=>`<button data-t="${t[0]}"${t[0]===tab?' class="on" aria-current="page"':""}><span>${t[1]}</span>${t[2]}</button>`).join("");nv.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(b.dataset.t!==tab)location.href=PG[b.dataset.t]})}
function boot(a){tab=a;buildNav();const g=$("#lg");if(g)g.textContent=LANGS[LK].f+" "+cap(LANGS[LK].n)+" ▾";render()}
addEventListener("pagehide",()=>{S.done=done;save()});

/* ---- Révision espacée, confort ---- */
const dayPlus=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
function grade(w,good){S.box[w[0]]=good?Math.min(5,(S.box[w[0]]||0)+1):0;S.due[w[0]]=dayPlus([0,1,3,7,14,30][S.box[w[0]]]);if(good)addXp(5);else save()}
const MIC_MSG="La reconnaissance vocale de votre navigateur peut envoyer votre voix à son fournisseur (par exemple Google dans Chrome) pour la transcrire. Ola ne l’enregistre pas. Continuer ?";
addEventListener("keydown",e=>{if(e.key==="Escape"){lmEl.hidden=true;const u=$("#um");if(u)u.hidden=true}});
if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});

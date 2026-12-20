/* Ola – langue de l’interface : détection automatique de l’appareil + choix manuel (fr, en, es).
   Le texte source est en français ; ce module traduit l’écran et tout ce que l’app affiche ensuite. */
(function(){
const L=["fr","en","es"],NAME={fr:"Français",en:"English",es:"Español"};
const TXT=`Bon retour|Welcome back|Bienvenido de nuevo
Reprenez là où vous vous êtes arrêté.|Pick up right where you left off.|Retoma justo donde lo dejaste.
Créez votre compte|Create your account|Crea tu cuenta
Quelques minutes par jour, à votre rythme.|A few minutes a day, at your own pace.|Unos minutos al día, a tu ritmo.
Prénom|First name|Nombre
E-mail|Email|Correo electrónico
Mot de passe|Password|Contraseña
Se connecter|Log in|Iniciar sesión
Créer le compte|Create account|Crear cuenta
ou continuer avec|or continue with|o continuar con
Nouveau ici ?|New here?|¿Nuevo aquí?
Créer un compte|Sign up|Crear una cuenta
Déjà inscrit ?|Already registered?|¿Ya tienes cuenta?
Automatique|Automatic|Automático
Passer|Skip|Omitir
Retour|Back|Atrás
Continuer|Continue|Continuar
Commencer|Start|Empezar
Quelle langue veux-tu apprendre ?|Which language do you want to learn?|¿Qué idioma quieres aprender?
Espagnol|Spanish|Español
Anglais|English|Inglés
Italien|Italian|Italiano
espagnol|Spanish|español
anglais|English|inglés
italien|Italian|italiano
Pourquoi apprendre cette langue ?|Why are you learning this language?|¿Por qué quieres aprender este idioma?
Voyager|Travel|Viajar
Mon travail|My job|Mi trabajo
Mes études|My studies|Mis estudios
Culture et loisirs|Culture and fun|Cultura y ocio
Parler avec mes proches|Talk with family and friends|Hablar con mis seres queridos
voyager|travel|viajar
mon travail|my job|mi trabajo
mes études|my studies|mis estudios
la culture et les loisirs|culture and fun|la cultura y el ocio
parler avec mes proches|talking with family and friends|hablar con mis seres queridos
Quel est ton niveau ?|What is your level?|¿Cuál es tu nivel?
Débutant complet|Complete beginner|Principiante total
Je connais quelques mots|I know a few words|Conozco algunas palabras
Je me débrouille|I can get by|Me defiendo
Intermédiaire|Intermediate|Intermedio
Quelques mots|A few words|Algunas palabras
Comment aimes-tu apprendre ?|How do you like to learn?|¿Cómo te gusta aprender?
Flashcards|Flashcards|Tarjetas
Dialogues|Dialogues|Diálogos
Prononciation|Pronunciation|Pronunciación
Combien de temps par jour ?|How much time per day?|¿Cuánto tiempo al día?
détente|relaxed|relajado
régulier|steady|constante
motivé|motivated|motivado
intensif|intensive|intensivo
Ton parcours est prêt|Your path is ready|Tu recorrido está listo
Langue|Language|Idioma
Objectif|Goal|Objetivo
Niveau|Level|Nivel
Apprendre|Learn|Aprender
Cartes|Cards|Tarjetas
Dialogue|Dialogue|Diálogo
Voix|Voice|Voz
Profil|Profile|Perfil
Votre parcours|Your path|Tu recorrido
Objectif du jour|Today’s goal|Objetivo del día
Vocabulaire|Vocabulary|Vocabulario
Mots illustrés avec audio|Illustrated words with audio|Palabras ilustradas con audio
Quiz express|Quick quiz|Quiz exprés
5 mots, les plus fragiles d’abord|5 words, weakest first|5 palabras, las más débiles primero
Au café|At the café|En el café
Dialogue guidé en 3 répliques|Guided dialogue in 3 lines|Diálogo guiado en 3 réplicas
Écoutez puis répétez|Listen then repeat|Escucha y repite
Touchez pour voir la traduction|Tap to see the translation|Toca para ver la traducción
Écouter|Listen|Escuchar
Précédent|Previous|Anterior
Suivant|Next|Siguiente
Rechercher un mot|Search a word|Buscar una palabra
Rechercher|Search|Buscar
Favori|Favorite|Favorito
Terminé|Done|¡Terminado!
Rejouer|Play again|Jugar de nuevo
Choisissez votre réponse :|Choose your reply:|Elige tu respuesta:
Dialogue réussi ! Vous avez commandé un café.|Well done! You ordered a coffee.|¡Bien hecho! Has pedido un café.
Recommencer|Start over|Empezar de nuevo
Écoutez, puis répétez au micro.|Listen, then repeat into the microphone.|Escucha y repite con el micrófono.
Le micro n’est pas disponible sur ce navigateur : l’écoute fonctionne.|The microphone isn’t available in this browser: listening still works.|El micrófono no está disponible en este navegador: la escucha funciona.
Micro refusé ou indisponible.|Microphone denied or unavailable.|Micrófono denegado o no disponible.
Mon profil|My profile|Mi perfil
Jour|Day|Día
Semaine|Week|Semana
Mois|Month|Mes
Objectif quotidien|Daily goal|Objetivo diario
Minutes par jour|Minutes per day|Minutos al día
Son et voix|Sound and voice|Sonido y voz
Thème de l’appareil|Device theme|Tema del dispositivo
Langue de l’appareil|Device language|Idioma del dispositivo
Mode sombre|Dark mode|Modo oscuro
Couleurs|Colors|Colores
Les couleurs s’appliquent au thème clair. Le thème sombre reste noir et blanc.|Colors apply to the light theme. The dark theme stays black and white.|Los colores se aplican al tema claro. El tema oscuro sigue en blanco y negro.
Océan|Ocean|Océano
Soleil|Sun|Sol
Forêt|Forest|Bosque
Touchez le cœur d’une flashcard pour ajouter un mot.|Tap a flashcard’s heart to add a word.|Toca el corazón de una tarjeta para añadir una palabra.
Refaire le sondage|Redo the survey|Repetir la encuesta
Exporter ma progression|Export my progress|Exportar mi progreso
Copié|Copied|Copiado
Maintenir pour réinitialiser|Hold to reset|Mantén para restablecer
débutant complet|complete beginner|principiante total
quelques mots|a few words|algunas palabras
je me débrouille|I can get by|me defiendo
intermédiaire|intermediate|intermedio
Passer à Premium|Go Premium|Hazte Premium
Premium actif|Premium active|Premium activo
Gérer|Manage|Gestionar
Voir|View|Ver
Mensuel|Monthly|Mensual
Annuel|Yearly|Anual
par mois|per month|al mes
par an|per year|al año
annuelle|yearly|anual
mensuelle|monthly|mensual
démonstration.|demo.|demostración.
Facturé chaque mois.|Billed monthly.|Facturado cada mes.
Inclus avec Premium|Included with Premium|Incluido con Premium
Leçons illimitées|Unlimited lessons|Lecciones ilimitadas
Toutes les langues|All languages|Todos los idiomas
Gel de série|Streak freeze|Congelar racha
Sans publicité|No ads|Sin publicidad
Mode hors ligne (bientôt)|Offline mode (coming soon)|Modo sin conexión (próximamente)
Prononciation avancée (bientôt)|Advanced pronunciation (coming soon)|Pronunciación avanzada (próximamente)
Essayer 7 jours gratuits|Try 7 days free|Prueba 7 días gratis
Premium activé|Premium activated|Premium activado
Maintenir pour annuler (démo)|Hold to cancel (demo)|Mantén para cancelar (demo)
Passer au niveau suivant|Go to the next level|Pasar al siguiente nivel
Votre vie privée|Your privacy|Su privacidad
Ola utilise le stockage local de votre navigateur pour fonctionner (essentiel). Avec votre accord, la police Outfit est chargée depuis Google Fonts, ce qui transmet votre adresse IP à Google.|Ola uses your browser’s local storage to work (essential). With your consent, the Outfit font is loaded from Google Fonts, which sends your IP address to Google.|Ola usa el almacenamiento local de su navegador para funcionar (esencial). Con su consentimiento, la fuente Outfit se carga desde Google Fonts, lo que envía su dirección IP a Google.
En savoir plus|Learn more|Más información
Polices Google Fonts|Google Fonts typefaces|Fuentes de Google Fonts
Tout refuser|Reject all|Rechazar todo
Enregistrer mon choix|Save my choice|Guardar mi elección
Tout accepter|Accept all|Aceptar todo
Aller au contenu|Skip to content|Ir al contenido
Année de naissance|Year of birth|Año de nacimiento
Vous avez moins de 15 ans : l’accord d’un parent ou tuteur est nécessaire.|You are under 15: a parent or guardian’s consent is required.|Eres menor de 15 años: se necesita el consentimiento de un padre o tutor.
E-mail du parent ou tuteur|Parent or guardian’s email|Correo del padre o tutor
Mon parent ou tuteur a donné son accord.|My parent or guardian has given their consent.|Mi padre o tutor ha dado su consentimiento.
J’ai lu et j’accepte les|I have read and accept the|He leído y acepto los
et la|and the|y la
politique de confidentialité|privacy policy|política de privacidad
CGU|Terms of Use|Condiciones de uso
CGV|Terms of Sale|Condiciones de venta
Je souhaite recevoir les nouveautés d’Ola par e-mail (facultatif).|I’d like to receive Ola news by email (optional).|Quiero recibir novedades de Ola por correo (opcional).
Indiquez votre année de naissance.|Enter your year of birth.|Indica tu año de nacimiento.
Indiquez l’e-mail de votre parent ou tuteur et cochez son accord.|Enter your parent or guardian’s email and tick their consent.|Indica el correo de tu padre o tutor y marca su consentimiento.
Vous devez accepter les CGU et la politique de confidentialité pour créer un compte.|You must accept the Terms of Use and privacy policy to create an account.|Debes aceptar las condiciones de uso y la política de privacidad para crear una cuenta.
Cochez l’acceptation des CGV pour continuer.|Tick the acceptance of the Terms of Sale to continue.|Marca la aceptación de las condiciones de venta para continuar.
Exercices|Exercises|Ejercicios
Dictée|Dictation|Dictado
Phrases|Sentences|Frases
Dictée et phrases à remettre en ordre|Dictation and sentence ordering|Dictado y frases para ordenar
Vérifier|Check|Comprobar
Limite du jour atteinte|Daily limit reached|Límite diario alcanzado
La version gratuite permet 3 sessions par jour pour cette activité. Elle se renouvelle demain.|The free version allows 3 sessions a day for this activity. It resets tomorrow.|La versión gratuita permite 3 sesiones al día para esta actividad. Se renueva mañana.
Voir Premium|See Premium|Ver Premium
Quêtes du jour|Daily quests|Misiones del día
Badges|Badges|Insignias
Gagner 20 XP aujourd’hui|Earn 20 XP today|Gana 20 XP hoy
Terminer un quiz|Finish a quiz|Termina un quiz
Retourner des cartes|Flip some cards|Gira algunas tarjetas
Premier pas|First step|Primer paso
3 jours d’affilée|3 days in a row|3 días seguidos
7 jours d’affilée|7 days in a row|7 días seguidos
5 mots maîtrisés|5 mastered words|5 palabras dominadas
5 favoris|5 favorites|5 favoritos
Rappel quotidien|Daily reminder|Recordatorio diario
Ajoute un rappel récurrent à ton calendrier (fichier .ics).|Add a recurring reminder to your calendar (.ics file).|Añade un recordatorio recurrente a tu calendario (archivo .ics).
Télécharger|Download|Descargar
Nouveautés par e-mail|News by email|Novedades por correo
Désactivable à tout moment ici. Chaque e-mail contiendra aussi un lien de désinscription.|You can turn this off any time here. Every email will also include an unsubscribe link.|Puedes desactivarlo aquí en cualquier momento. Cada correo incluirá también un enlace para darse de baja.
Mes données et confidentialité|My data and privacy|Mis datos y privacidad
Télécharger mes données|Download my data|Descargar mis datos
Gérer mes cookies|Manage my cookies|Gestionar mis cookies
Supprimer mon compte et mes données|Delete my account and data|Eliminar mi cuenta y mis datos
Mentions légales|Legal notice|Aviso legal
Confidentialité|Privacy|Privacidad
Cookies|Cookies|Cookies
Licences|Licenses|Licencias
Résilier mon abonnement|Cancel my subscription|Cancelar mi suscripción
Exercer mon droit de rétractation|Exercise my right of withdrawal|Ejercer mi derecho de desistimiento
Procédure et formulaire : voir les|Procedure and form: see the|Procedimiento y formulario: consulta las
Gratuit et Premium|Free and Premium|Gratis y Premium
Gratuit|Free|Gratis
Quiz et exercices par jour|Quizzes and exercises per day|Quizzes y ejercicios al día
Illimité|Unlimited|Ilimitado
Langues apprises en même temps|Languages learned at once|Idiomas aprendidos a la vez
Toutes|All|Todos
Statistiques|Statistics|Estadísticas
Jour, semaine|Day, week|Día, semana
Jour, semaine, mois|Day, week, month|Día, semana, mes
Gels de série|Streak freezes|Congelaciones de racha
Non|No|No
mois|month|mes
an|year|año
annuelle.|yearly.|anual.
mensuelle.|monthly.|mensual.
Le mode hors ligne et les rappels sont disponibles pour tous.|Offline mode and reminders are available to everyone.|El modo sin conexión y los recordatorios están disponibles para todos.
Facturé chaque mois, renouvelé automatiquement jusqu’à résiliation.|Billed monthly, renewed automatically until cancelled.|Facturado cada mes, renovado automáticamente hasta su cancelación.
Facturé chaque année, renouvelé automatiquement jusqu’à résiliation.|Billed yearly, renewed automatically until cancelled.|Facturado cada año, renovado automáticamente hasta su cancelación.
Aucun paiement pendant l’essai.|No payment during the trial.|Sin pago durante la prueba.
Vous pouvez résilier à tout moment, en deux clics, sans frais.|You can cancel at any time, in two clicks, at no cost.|Puedes cancelar en cualquier momento, en dos clics, sin coste.
Vous disposez aussi d’un droit de rétractation de 14 jours (voir les|You also have a 14-day right of withdrawal (see the|También tienes un derecho de desistimiento de 14 días (consulta las
Démonstration : aucun paiement réel n’est effectué. Les prix sont des exemples.|Demo: no real payment is made. Prices are examples.|Demostración: no se realiza ningún pago real. Los precios son ejemplos.`;
const dict={en:{},es:{}};
TXT.split("\n").forEach(l=>{const[a,b,c]=l.split("|");dict.en[a]=b;dict.es[a]=c});
const RX=[
[/^Carte (\d+) sur (\d+)$/,"Card $1 of $2","Tarjeta $1 de $2"],
[/^niveau (\d+)\/5\. Touchez pour retourner\.$/,"level $1/5. Tap to flip.","nivel $1/5. Toca para girar."],
[/^Comment dit-on en (.+) \?$/,"How do you say this in $1?","¿Cómo se dice en $1?"],
[/^\+(\d+) XP gagnés\.$/,"+$1 XP earned.","+$1 XP ganados."],
[/^(\d+) activité\(s\) sur 4 terminée\(s\)$/,"$1 of 4 activities done","$1 de 4 actividades completadas"],
[/^(\d+) jour\(s\)$/,"$1 day(s)","$1 día(s)"],
[/^Série : (\d+) jour\(s\)$/,"Streak: $1 day(s)","Racha: $1 día(s)"],
[/^(\d+) maîtrisé\(s\)$/,"$1 mastered","$1 dominadas"],
[/^(\d+) à revoir$/,"$1 to review","$1 por repasar"],
[/^Je pratique pour (.+)\.$/,"I’m learning for $1.","Practico para $1."],
[/^(\d+) min par jour, pour (.+)$/,"$1 min a day, for $2","$1 min al día, para $2"],
[/^(.+ TTC) par (.+)$/,"$1 per $2","$1 al $2"],[/^7 jours d’essai gratuit, puis (.+)\.$/,"7-day free trial, then $1.","7 días de prueba gratis, luego $1."],
[/^Mes favoris \((\d+)\)$/,"My favorites ($1)","Mis favoritos ($1)"],
[/^Très bien \((\d+) %\)$/,"Very good ($1 %)","Muy bien ($1 %)"],
[/^Soit (.+) par mois\.?$/,"That’s $1 per month","Es decir, $1 al mes"],[/^(\d+) % d’économie\.$/,"$1 % savings.","$1 % de ahorro."],[/^Offre (.+)$/,"Plan: $1","Plan: $1"],
[/^niveau (.+)$/,"level $1","nivel $1"],[/^(\d+) mots\.$/,"$1 words.","$1 palabras."],
[/^À retravailler \((\d+) %\) : j’ai entendu « (.*) »$/,"Needs work ($1 %): I heard “$2”","A mejorar ($1 %): he oído «$2»"]];
let cur="fr";
const pref=()=>(typeof S!=="undefined"&&S.ui)||"auto";
const det=()=>{for(const x of(navigator.languages||[navigator.language||"fr"])){const c=x.slice(0,2).toLowerCase();if(L.includes(c))return c}return"en"};
const AFF=/^([\s\p{Extended_Pictographic}\p{Regional_Indicator}\u200d\uFE0F▾✓←→]*)([\s\S]*?)([\s\p{Extended_Pictographic}\p{Regional_Indicator}\u200d\uFE0F▾✓←→]*)$/u;
function tr(s){if(cur==="fr")return s;const m=s.match(AFF);return m&&m[2]?m[1]+core(m[2])+m[3]:s}
function core(c){
 const d=dict[cur][c];if(d!==undefined)return d;
 for(const r of RX){const m=c.match(r[0]);if(m)return r[cur==="en"?1:2].replace(/\$(\d)/g,(_,i)=>tr(m[i]))}
 if(c.includes(" · "))return c.split(" · ").map(tr).join(" · ");
 if(/[.!?] \S/.test(c))return c.split(/(?<=[.!?]) /).map(tr).join(" ");
 return c}
const O=new WeakMap(),AT=["placeholder","aria-label","title"];
function apply(root){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),a=[];let n;while(n=w.nextNode())a.push(n);
 a.forEach(n=>{const p=n.parentNode;if(!p||/^(SCRIPT|STYLE)$/.test(p.nodeName))return;
  let o=O.get(n);if(!o||(n.nodeValue!==o.t&&n.nodeValue!==o.s)){o={s:n.nodeValue,t:n.nodeValue};O.set(n,o)}
  const t=tr(o.s);if(t!==n.nodeValue)n.nodeValue=t;o.t=t});
 root.querySelectorAll&&root.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el=>AT.forEach(k=>{
  if(!el.hasAttribute(k))return;const d="data-i-"+k;if(!el.hasAttribute(d))el.setAttribute(d,el.getAttribute(k));
  const t=tr(el.getAttribute(d));if(el.getAttribute(k)!==t)el.setAttribute(k,t)}))}
const q=s=>document.querySelector(s);
function label(){const b=q("#lg2");if(b)b.textContent="🌐 "+NAME[cur]+" ▾"}
function use(){cur=pref()==="auto"?det():pref();document.documentElement.lang=cur;apply(document.body);label()}
function set(v){S.ui=v;save();use()}
const um=document.createElement("div");um.className="menu";um.id="um";um.hidden=true;(q("#app")||document.body).appendChild(um);
function menu(){um.innerHTML=["auto",...L].map(k=>`<button data-u="${k}" class="${pref()===k?"on":""}">${k==="auto"?"🌐 Automatique":NAME[k]}</button>`).join("");
 um.querySelectorAll("button").forEach(b=>b.onclick=()=>{set(b.dataset.u);um.hidden=true})}
const b2=q("#lg2");if(b2)b2.onclick=e=>{e.stopPropagation();menu();um.hidden=!um.hidden};
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)apply(n);else if(n.nodeType===3&&n.parentNode)apply(n.parentNode)}))).observe(document.body,{childList:true,subtree:true});
addEventListener("languagechange",()=>{if(pref()==="auto")use()});
window.OlaUI={set,pref,cur:()=>cur};
use();
})();

let signup=false;
$("#tg").onclick=()=>{signup=!signup;$("#auth").classList.toggle("up",signup);$("#nm").style.display=signup?"block":"none";
$("#aT").textContent=signup?"Créez votre compte":"Bon retour";$("#aS").textContent=signup?"Quelques minutes par jour, à votre rythme.":"Reprenez là où vous vous êtes arrêté.";
$("#go").textContent=signup?"Créer le compte":"Se connecter";$("#sw").textContent=signup?"Déjà inscrit ?":"Nouveau ici ?";$("#tg").textContent=signup?"Se connecter":"Créer un compte"};
$("#tg").addEventListener("click",()=>{$("#su").style.display=signup?"block":"none";$("#er").textContent=""});
$("#by").oninput=()=>{const y=+$("#by").value;$("#par").style.display=y>1900&&new Date().getFullYear()-y<15?"block":"none"};
$("#go").onclick=()=>{
 if(signup){const y=+$("#by").value,age=new Date().getFullYear()-y,er=$("#er");er.textContent="";
  if(!y||y<1900||y>new Date().getFullYear()){er.textContent="Indiquez votre année de naissance.";return}
  if(age<15&&(!/^\S+@\S+\.\S+$/.test($("#pe").value)||!$("#pc").checked)){er.textContent="Indiquez l’e-mail de votre parent ou tuteur et cochez son accord.";return}
  if(!$("#c1").checked){er.textContent="Vous devez accepter les CGU et la politique de confidentialité pour créer un compte.";return}
  S.cons={cgu:Date.now(),mkt:$("#c2").checked,minor:age<15,parent:age<15?$("#pc").checked:null};S.mkt=$("#c2").checked;save()}
 location.href=S.ob?"accueil.html":"sondage.html"};

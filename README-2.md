# Ola – prototype web multi-pages

Ouvrir `index.html` dans Chrome ou Safari récents (connexion internet nécessaire pour la police).

Pages : index, connexion, sondage, accueil, flashcards, quiz, dialogue, prononciation, exercices, profil + pages légales.

- `css/style.css` : styles et thèmes (variables en haut) ; `css/logo.css` : logo
- `js/core.js` : données, état (localStorage), langues apprises, thème, navigation, partagés par toutes les pages
- `js/<page>.js` : le code propre à chaque page
- `js/i18n.js` : langue de l'interface (fr, en, es) avec détection automatique de l'appareil

Important : les pages partagent la progression via le stockage du navigateur. Si la progression ne se retrouve pas d’une page à l’autre en ouvrant les fichiers directement, lancez un petit serveur dans ce dossier (`python3 -m http.server`, puis http://localhost:8000) ou hébergez le dossier sur un site.

Limites : la connexion est une démonstration (aucun serveur). L’application est entièrement gratuite : il n’y a plus d’abonnement.

## Nouveautés
Exercices (dictée, phrases à remettre en ordre), révision espacée (dates de révision), quêtes et badges, rappel en .ics, mode hors ligne (PWA : manifest + service worker, via http/https), conformité (voir `CONFORMITE.md`), pages légales (modèles).
Le mode hors ligne et l'installation fonctionnent via http(s) (serveur local ou hébergement), pas en ouvrant les fichiers directement.

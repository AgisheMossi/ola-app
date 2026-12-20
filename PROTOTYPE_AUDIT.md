# Audit initial du prototype Ola

Source examinée : `ola-app.zip` fourni dans la conversation. Archive conservée intacte dans `prototype/ola-app-original.zip`.

## Structure observée
- Pages HTML : démarrage, connexion, sondage, accueil, flashcards, quiz, dialogue, prononciation, exercices, profil et pages légales.
- JavaScript : `core.js`, scripts par page, `i18n.js`, `consent.js`.
- CSS : `style.css`, `logo.css`.
- PWA : `manifest.webmanifest`, `sw.js`, icônes 192/512 et logo PNG.
- Documents : `README.md`, `CONFORMITE.md`, pages légales et licences.

## Constats vérifiés dans le code
- `js/core.js` charge et sauvegarde l'état sous la clé `localStorage` `ola`.
- La connexion de démonstration est dans `js/connexion.js` ; le README indique explicitement qu'il n'y a pas de serveur.
- Le catalogue pédagogique embarqué comprend espagnol, anglais et italien.
- Le vocabulaire embarqué contient 18 entrées par langue ; la quantité affichée dépend du niveau sélectionné (6, 12 ou 18 selon le code).
- Le prototype contient 4 phrases modèles et un dialogue « Au café » de 3 échanges par langue.
- La progression de révision utilise `S.box` et `S.due`, avec des intervalles codés dans `grade()`.
- XP, série, historique journalier, favoris, préférences de thème et son sont conservés dans l'état local.
- Le service worker est enregistré uniquement sur une origine HTTP(S).
- La reconnaissance vocale utilise les API du navigateur et un avertissement indique que le fournisseur du navigateur peut traiter la voix.
- `CONFORMITE.md` qualifie les pages légales de modèles et signale notamment que l'accord parental est déclaratif et que la suppression est locale seulement.

## À préserver
- Identité visuelle, logo comme référence, palette, thèmes et typographie.
- Parcours et micro-interactions utiles.
- Textes et contenus existants après vérification pédagogique et linguistique.
- Logique de révision espacée, à formaliser et tester avant migration.

## À ne pas supposer
- Le prototype n'est pas une application Flutter.
- Il n'y a pas d'authentification serveur, de base distante ou de synchronisation.
- Les données embarquées ne constituent pas encore un cours A1 complet.
- Le consentement local n'est pas une preuve suffisante pour les futurs traitements serveur.

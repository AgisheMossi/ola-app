# Conformité : les 20 points, état dans ce prototype

Je ne suis pas juriste : les pages légales sont des **modèles** à compléter (zones « À COMPLÉTER ») et à faire relire avant publication.

| # | Point | État |
|---|---|---|
| 1 | Mentions légales | Modèle fourni (`mentions-legales.html`), à compléter |
| 2 | Confidentialité (RGPD) | Modèle fourni, tableau des données et outils tiers ; à compléter si comptes en ligne |
| 3 | CGV / CGU | CGU fournies (modèle). Pas de CGV : l’app est gratuite |
| 4 | Droit de rétractation | Sans objet pour l’instant : plus d’offre payante. À ajouter avec les CGV si un abonnement revient |
| 5 | Politique cookies | `cookies.html` (tableau des traceurs) |
| 6 | Bandeau cookies | Fait : refuser / accepter / choisir au même niveau, redemandé après 6 mois, police Google chargée seulement avec accord |
| 7 | Consentement formulaires | Fait : cases non précochées (CGU obligatoires, e-mails facultatif), preuve horodatée en local |
| 8 | Zéro donnée inutile | Fait : aucun serveur, aucun mot de passe stocké, année de naissance non conservée |
| 9 | Audit des outils tiers | Fait : liste dans la confidentialité ; avertissement avant la reconnaissance vocale |
| 10 | Zéro dark pattern | Fait : refuser aussi simple qu’accepter, aucun compte à rebours ni culpabilisation |
| 11 | Zéro frais cachés | Sans objet : application entièrement gratuite |
| 12 | Zéro faux avis | Aucun avis ni témoignage dans l’app |
| 13 | Zéro promesse non prouvée | Textes revus, aucune promesse de résultat |
| 14 | Texte alt des images | Logo avec `aria-label`, boutons nommés, emojis décoratifs |
| 15 | Contraste des couleurs | Couleurs de texte vérifiées par calcul (4,5:1 minimum) sur les thèmes clairs ; à revérifier à chaque changement |
| 16 | Navigation au clavier | Lien d’évitement, focus visible, `aria-current`, Échap ferme les menus ; à tester avec un lecteur d’écran |
| 17 | Accord parental | Déclaratif (moins de 15 ans) ; **vérification réelle impossible sans serveur** |
| 18 | Lien de désinscription | Interrupteur dans le Profil ; le lien dans les e-mails nécessite l’envoi d’e-mails (serveur) |
| 19 | Licences polices/images | `licences.html` ; **logo généré par IA : à vérifier** |
| 20 | Suppression des données | Fait : téléchargement JSON et suppression locale ; la suppression côté serveur viendra avec les comptes |

## Ce qui nécessite un serveur (non faisable dans ce prototype)
Vrais comptes et connexion Google/Apple/Facebook, synchronisation, e-mails (désinscription, accord parental), classement entre amis, notifications push, vérification d’âge.

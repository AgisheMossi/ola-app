# Ola — décisions d'architecture (ADR initial)

Date : 20 décembre 2026
Statut : proposition de phase 0, à confirmer avant mise en production.

## Produit et périmètre
- Produit : Ola, apprentissage de langues pour francophones.
- Première cible : Android ; web prototype conservé pendant la transition.
- Premier parcours : espagnol A1.
- Public visé : francophones du monde entier.
- Fonctions sociales : hors MVP.
- Budget de départ : 0 €.
- Contrainte de développement : aucun ordinateur personnel ; pilotage depuis iPhone et outils cloud.

## Choix techniques
- Application mobile : Flutter / Dart.
- Base locale : SQLite (via une bibliothèque Flutter maintenue) pour cache et file d'attente hors ligne.
- Backend : Supabase.
- Base serveur : PostgreSQL.
- Authentification : Supabase Auth, d'abord e-mail/mot de passe + vérification e-mail ; fournisseurs sociaux après le MVP.
- API : API générée Supabase pour CRUD sous RLS ; fonctions serveur pour suppression de compte, opérations XP sensibles et synchronisation contrôlée.
- Code : GitHub, dépôt privé au départ.
- Développement cloud : GitHub Codespaces si quota disponible ; CI Android via GitHub Actions ou autre runner cloud gratuit disponible au moment du build.
- Tests : tests unitaires Flutter, tests d'intégration, tests RLS et tests manuels sur appareil Android.

## Hébergement et résidence
- Choisir une région Supabase précise dans l'UE : Frankfurt `eu-central-1` ou Paris `eu-west-3`.
- Ne pas choisir une région générique « Europe » si la résidence UE stricte est une exigence.
- Le choix de région est définitif pour un projet existant ; une migration vers un nouveau projet est nécessaire pour changer de région.
- La résidence de la base, Auth et objets Storage à l'origine ne signifie pas que tous les traitements annexes restent exclusivement dans cette région : vérifier Edge Functions, CDN, e-mails, journaux, sauvegardes et sous-traitants.
- L'hébergement UE n'est pas, à lui seul, une preuve de conformité RGPD.

## Stratégie de migration
- Ne pas réécrire ni supprimer le prototype immédiatement.
- Garder l'archive originale intacte dans le dépôt.
- Documenter le format local `localStorage` clé `ola`.
- Écrire un adaptateur de migration versionné qui lit les données locales, affiche un récapitulatif et n'envoie qu'après authentification et information de l'utilisateur.
- Ne pas migrer les préférences de consentement comme si elles étaient des preuves serveur suffisantes ; conserver le contexte, la version et la date et recueillir à nouveau les consentements requis.

## Synchronisation
- Écritures immédiates en local ; file d'attente persistante ; envoi idempotent.
- Chaque événement client porte un UUID unique et un horodatage client informatif ; le serveur attribue l'heure de réception.
- Progression : conserver des événements d'apprentissage dédupliqués et calculer l'état courant côté serveur ou via une fonction déterministe.
- Favoris : opérations explicites add/remove avec horodatage serveur.
- Préférences : dernière modification serveur par champ, sauf données qui nécessitent une règle métier spécifique.
- Suppression de compte : marqueur de suppression côté serveur et purge coordonnée ; les appareils hors ligne ne doivent jamais recréer le compte ou les données supprimées.

## Hors MVP
- Classements, amis, chat, abonnement, paiements, publicité, IA conversationnelle, reconnaissance phonétique avancée, nouveaux langages.

## Décision à confirmer
- Pour le premier environnement : Frankfurt ou Paris. Pour un public mondial, le choix dépend du compromis entre résidence UE et latence ; le besoin de résidence UE prime ici.

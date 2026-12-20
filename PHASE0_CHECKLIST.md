# Phase 0 — checklist opérationnelle

## Étape A — comptes et sauvegarde
- [ ] Confirmer si tu possèdes déjà un compte GitHub.
- [ ] Créer un dépôt privé nommé `ola` (ne pas le rendre public au début).
- [ ] Importer `ola-app-original.zip` et ce dossier de cadrage.
- [ ] Activer l'authentification à deux facteurs sur GitHub.
- [ ] Ne jamais ajouter de secrets au dépôt.

## Étape B — Supabase
- [ ] Créer un compte Supabase.
- [ ] Créer un projet de développement en région Frankfurt `eu-central-1` ou Paris `eu-west-3`.
- [ ] Choisir un mot de passe de base fort et le conserver dans un gestionnaire sécurisé.
- [ ] Garder les clés uniquement dans les secrets du projet / CI ; la clé `service_role` ne va jamais dans l'application.
- [ ] Examiner et tester le SQL de migration sur un projet jetable avant tout usage réel.
- [ ] Vérifier les politiques RLS avec deux comptes de test distincts.

## Étape C — environnement sans ordinateur
- [ ] Ouvrir GitHub depuis Safari et vérifier l'accès au dépôt.
- [ ] Vérifier l'accès à GitHub Codespaces depuis le navigateur mobile ; l'éditeur sur petit écran peut être inconfortable.
- [ ] Utiliser le quota gratuit personnel avec prudence ; arrêter les Codespaces inutilisés.
- [ ] Préparer une CI cloud pour produire un APK de test ; vérifier les quotas avant chaque build.
- [ ] Prévoir un appareil Android pour installer et tester l'APK. Sans appareil Android, les tests finaux devront être faits par un testeur équipé.

## Étape D — conception produit
- [ ] Valider les écrans MVP : inscription, connexion, sondage, accueil, unité, leçon, exercice, révision, profil, export et suppression.
- [ ] Définir la progression A1 espagnol avec un enseignant ou locuteur compétent.
- [ ] Définir les critères d'acceptation de la synchronisation et du mode hors ligne.
- [ ] Faire relire les textes de confidentialité, CGU et consentements avant collecte de données réelles.

## Critères de sortie de phase 0
- Dépôt GitHub privé créé et sauvegarde vérifiée.
- Région Supabase choisie avant création du projet.
- Schéma de données revu et validé.
- Périmètre MVP et critères d'acceptation documentés.
- Plan de construction Android cloud testé sur une application Flutter minimale.

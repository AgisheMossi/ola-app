# Ola — Phase 0 starter pack

Ce dossier constitue le premier livrable de cadrage. Il ne contient ni clés secrètes, ni projet Supabase déjà créé, ni application Flutter compilée.

## Contenu
- `docs/DECISIONS.md` : décisions techniques et contraintes du projet.
- `docs/PHASE0_CHECKLIST.md` : étapes de préparation adaptées à un travail depuis iPhone.
- `docs/PROTOTYPE_AUDIT.md` : constats vérifiés dans l'archive originale.
- `supabase/migrations/0001_initial_schema.sql` : première proposition de schéma SQL avec RLS, à relire avant exécution.
- `prototype/ola-app-original.zip` : copie intacte de l'archive reçue.

## Ordre recommandé
1. Créer/valider le compte GitHub et créer un dépôt privé `ola`.
2. Importer le prototype original dans ce dépôt sans le modifier.
3. Créer un projet Supabase en région Frankfurt (`eu-central-1`) ou Paris (`eu-west-3`) — choisir définitivement avant création.
4. Exécuter le SQL dans un projet de développement uniquement après revue.
5. Créer ensuite le squelette Flutter dans le dépôt.

Ne jamais publier une clé `service_role`, un mot de passe, un jeton ou un fichier `.env` dans GitHub.

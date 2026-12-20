OLA — DECISIONS DU PROJET

Version : 0.2
Statut : Décisions validées
Projet : Ola

1. Vision du produit

Ola est une application mobile internationale d’apprentissage des langues.

Elle permet aux personnes parlant français ou anglais d’apprendre de nouvelles langues grâce à des parcours progressifs, des exercices interactifs et des révisions espacées.

2. Plateforme

* Android en priorité.
* Application développée avec Flutter.
* Aucun développement ordinateur prévu.
* Publication future sur Google Play.

3. Public cible

* Personnes parlant français ou anglais.
* Public international.
* Niveau débutant pour le premier parcours.
* Âge minimum commercial envisagé : 13 ans.
* Protection des mineurs selon les lois applicables dans chaque pays.

4. Langues

Langues de départ

* Français.
* Anglais.

Première langue apprise

* Espagnol.
* Niveau A1.
* Variante internationale neutre.

Interface

* Français.
* Anglais.
* Détection automatique de la langue de l’appareil.
* Possibilité de changer manuellement la langue.

Les autres langues seront ajoutées progressivement.

5. Organisation pédagogique

Les cours sont organisés par paire linguistique :

Langue de départ → Langue apprise.

Exemples :

* Français → Espagnol.
* Anglais → Espagnol.

Le contenu pédagogique est rédigé une seule fois dans la langue apprise.

Les traductions sont stockées séparément pour chaque langue de départ.

6. Architecture technique

* Application mobile : Flutter.
* Backend : Supabase.
* Authentification : Supabase Auth.
* Base de données : PostgreSQL.
* Synchronisation : Supabase et file d’attente hors ligne.
* Hébergement : Union européenne.
* Gestion des dates : fuseaux horaires IANA.
* Dépôt du code : GitHub privé.

7. Comptes et synchronisation

Fonctionnalités prévues :

* Inscription par e-mail.
* Connexion sécurisée.
* Vérification de l’adresse e-mail.
* Réinitialisation du mot de passe.
* Synchronisation entre appareils.
* Migration des données du prototype.
* Suppression réelle du compte.
* Export des données personnelles.

8. Reconnaissance vocale

Priorité aux capacités vocales disponibles sur l’appareil.

La disponibilité devra être vérifiée selon :

* Le pays.
* La langue.
* L’accent.
* Le système Android.
* Le fournisseur de reconnaissance vocale.

Les données vocales devront être protégées.

9. Fonctionnalités sociales

Les amis, classements et fonctions communautaires sont reportés après la première version.

10. Design

Nom : Ola.

Identité visuelle à conserver :

* Police Outfit.
* Indigo : #4f46e5.
* Rose : #ec7fe0.
* Bleu nuit : #1b1470.
* Fond clair : #f4f4fb.
* Thème sombre : noir et blanc cassé.

Conserver les micro-animations existantes du prototype.

11. Confidentialité et conformité

Prendre en compte :

* RGPD.
* UK GDPR.
* CCPA/CPRA.
* PIPEDA.
* Loi 25 du Québec.
* COPPA.
* WCAG 2.2 AA.

Prévoir des pages légales françaises et anglaises.

Les règles relatives aux mineurs et au consentement parental devront être adaptées aux pays concernés.

12. Budget

Budget initial disponible : 0 €.

Priorité aux outils gratuits et aux quotas gratuits.

Aucun abonnement payant ou service facturé ne doit être activé sans validation préalable.

13. Feuille de route

Phase 0 — Fondations

* Organisation GitHub.
* Documentation.
* Audit du prototype.
* Architecture technique.
* Préparation Supabase.

Phase 1 — MVP

* Application Flutter.
* Comptes utilisateurs.
* Synchronisation.
* Espagnol A1.
* Fonctionnement hors ligne.
* Conformité essentielle.

Phase 2 — Enrichissement

* Plus de contenus.
* Nouveaux exercices.
* Audio.
* Grammaire.
* Progression pédagogique.

Phase 3 — Internationalisation

* Nouvelles langues.
* Variantes régionales.
* Notifications.
* Amélioration de la reconnaissance vocale.

Phase 4 — Engagement

* Amis.
* Classements.
* Communauté.

Phase 5 — Publication

* Tests.
* Audit de sécurité.
* Préparation Google Play.
* Publication Android.

14. Principe de développement

Le prototype original doit être conservé intact.

Chaque nouvelle fonctionnalité doit être testée avant de remplacer son équivalent dans le prototype.

La sécurité, la confidentialité, l’accessibilité et la qualité pédagogique sont prioritaires.

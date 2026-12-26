# SISAJ — cible Neon de recette propre

**Date :** 26 décembre 2026  
**Portée :** démonstration et données synthétiques uniquement. Aucun dossier judiciaire réel n'est autorisé sur cette cible.

## Ressources isolées

- Projet Neon existant : `SISAJ` (`dawn-mouse-03568089`), conservé comme conteneur indépendant.
- Branche de recette propre créée depuis la branche de production vide : `sisaj-clean-staging-2026-12-26` (`br-shy-violet-b5kl9jjp`).
- Compute dédié : `ep-plain-grass-b52kakf2`, 0,25 CU, région AWS US East 2. Aucun schéma n'a encore été appliqué au moment de la création.
- Branche `production` et branche historique `migration-render-20261110` laissées intactes.

## Modèle de déploiement

Le Blueprint Render est limité au plan gratuit, à Francfort, avec auto-deploy désactivé. Il ne crée pas de base PostgreSQL Render : la seule base de recette est la branche Neon ci-dessus. Le health check utilise `/health`.

Variables obligatoires :
- `DATABASE_URL` : d'abord la connexion propriétaire pour l'initialisation contrôlée, puis remplacée par le rôle applicatif restreint.
- `SISA_BOOTSTRAP_KEY` : clé temporaire, conservée comme secret Render, jamais dans Git.
- `SISA_DEPLOYMENT=render`, `SISA_DATA_MODE=synthetic`, `SISA_SECURE_COOKIE=1`.

## Séquence de sécurité

1. Premier démarrage sur la branche Neon dédiée, avec `SISA_SCHEMA_INIT=1` et `SISA_MAINTENANCE_MODE=1`. L'initialisation DDL est permise, mais toutes les routes métier restent bloquées; seul `/health` répond.
2. Vérifier le catalogue PostgreSQL et les versions de schéma.
3. Créer un rôle PostgreSQL dédié `sisa_app` avec droits `read_write` sur la base `neondb`, schéma `public` uniquement.
4. Remplacer `DATABASE_URL` par la connexion de `sisa_app`; définir `SISA_SCHEMA_INIT=0` et `SISA_MAINTENANCE_MODE=0`. Le rôle applicatif ne peut pas créer ou modifier le schéma.
5. Déployer à nouveau, vérifier `/health`, effectuer le bootstrap administrateur unique avec la clé temporaire, puis supprimer `SISA_BOOTSTRAP_KEY` des variables Render.
6. Tester les parcours avec données synthétiques : connexion, rôles, dossiers, import, registre, audit, exports, indicateurs, restauration et cloisonnement.
7. Ne pas connecter une source réelle, importer un classeur institutionnel, ni basculer vers production avant validation et sauvegarde indépendante.

## Contrôles de code

- Les tests PostgreSQL existants utilisent un conteneur local isolé (ports 127.0.0.1:55432, base `sisa_test`) et refusent toute autre cible.
- Le schéma est initialisé uniquement lorsque `SISA_SCHEMA_INIT=1`; par défaut, le rôle applicatif ignore les DDL.
- Le mode maintenance protège la phase d'initialisation et laisse uniquement `/health` accessible.
- Le workflow de validation existant couvre SQLite, navigateur, restauration et PostgreSQL 16/18.

## État à date

La branche Neon propre et son compute dédié existent. Le dépôt contient maintenant le garde-fou DDL, le mode maintenance et un Blueprint gratuit. La création du service Render et le premier bootstrap restent conditionnés à la réussite CI et à la vérification du schéma sur cette branche.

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

La cible a été initialisée et le service de recette est en ligne :
- Service Render `sisaj-recette-privee`, identifiant `srv-dcnglndckfvc73dsuqc0`, plan Free, région Frankfurt, auto-deploy OFF, health check `/health`.
- Premier déploiement : `dep-dcnglo5ckfvc73dsut2g` Live. Le journal confirme `GET /health 200`; la phase maintenance a gardé les routes métier indisponibles pendant l'initialisation.
- 33 tables créées dans le schéma public; migrations `004-legal-additive` et `005-complete-register` présentes.
- Comptes applicatifs : zéro utilisateur, zéro dossier; cinq profils de gestion et configuration par défaut initialisés.
- Rôle runtime `sisa_app` créé avec droits `read_write` limités à `neondb.public`. La connexion Render a été basculée vers ce rôle; `SISA_SCHEMA_INIT=0`, `SISA_MAINTENANCE_MODE=0`.
- Déploiement runtime : `dep-dcngmhd9fdbs73dutvig` Live. La connexion en tant que `sisa_app` a été vérifiée; un INSERT/DELETE synthétique a réussi et le contrôle final confirme zéro ligne de test résiduelle.
- CI GitHub Actions de la PR #14 : SQLite/browser/restore, PostgreSQL 16 et PostgreSQL 18 réussis. PR fusionnée au commit `c8ecb25`.

**Seule étape opérateur restante :** créer le premier compte administrateur avec la clé temporaire `SISA_BOOTSTRAP_KEY` stockée dans les variables d'environnement Render. Copier cette valeur localement depuis le tableau de bord Render et appeler `POST /auth/bootstrap` avec un nom d'utilisateur choisi et un mot de passe fort. Après confirmation du compte créé, retirer la variable `SISA_BOOTSTRAP_KEY` (ou la vider) et vérifier la connexion. Ne pas transmettre la clé ni le mot de passe dans ChatGPT.

La cible demeure strictement synthétique. Aucune donnée réelle n'a été importée; la branche Neon production et la branche historique restent intactes.

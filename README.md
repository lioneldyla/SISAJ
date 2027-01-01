# SISAJ v0.9.0 — registre, pilotage et suivi procédural

Système de gestion et d’analyse PPEF : interface française responsive, API FastAPI et stockage PostgreSQL sur Render. Évolution du socle v0.2 hybride fourni, conservant les parcours métier existants et le mode local SQLite.

**Version de démonstration, données synthétiques uniquement. Aucun hébergement de données judiciaires réelles n’est autorisé par cette livraison.** Les indicateurs restent provisoires. Les modules officiels complets, la recette institutionnelle et la revue indépendante restent à réaliser.

## Reprise P1 — 27 décembre 2026

[Rapport de reprise et recette synthétique P1](docs/REPRISE_P1_2026-12-27.md) : contrôles des endpoints publics de la recette isolée, intégration sélective des apports de la PR #6 sur le socle v0.9.0, limites de migration et recette humaine. Branche de revue exclusivement ; aucun déploiement. Les constats ci-dessous du 22 décembre restent historiques.

## État vérifié le 22 décembre 2026

Le code applicatif de référence est `192f711e997ceae68b986b37a91a54bab9a30204`, version **0.9.0-demo**. Les corrections de la [PR nº 13](https://github.com/lioneldyla/SISAJ/pull/13) sont fusionnées. Elles empêchent notamment la corruption de l’infraction à la correction, les doublons RP/année à la modification et plusieurs erreurs d’import.

Le [dernier contrôle programmé consulté](https://github.com/lioneldyla/SISAJ/actions/runs/50850707081) est réussi : SQLite, navigateur, PostgreSQL 16 et 18 et restaurations de test. Il porte sur le commit applicatif ci-dessus. Ces essais synthétiques ne constituent ni une recette institutionnelle ni une sauvegarde de la base hébergée.

**Service distant :** `/ready` et `/health` ont répondu HTTP **503** au contrôle du 22 décembre. L’accès de gestion Render au workspace attendu est refusé ; le dernier déploiement, la base source et le motif actuel de l’indisponibilité ne peuvent pas être reconfirmés. Aucun déploiement n’est effectué par cette actualisation.

**Migration :** les deux branches Neon connues existent, mais chacune présente **zéro table publique** dans `neondb`. La cible préparée n’est donc pas une restauration SISAJ. Aucun transfert ni hébergement Cloudflare applicatif n’est attesté.

La [fiche de reprise](docs/REPRISE.md), le [registre de suivi](docs/PILOTAGE_SISAJ.json) et la [feuille de route](docs/roadmap.md) constituent les points d’entrée courants. Le [rapport d’audit du 18 novembre](docs/AUDIT_2026-11-18.md) conserve les résultats historiques. La [PR nº 6](https://github.com/lioneldyla/SISAJ/pull/6), encore en brouillon et non fusionnable au contrôle, reste à réconcilier avec main ; ses fonctions ne doivent pas être présentées comme intégrées.

## Historique — évolution v0.5 du 25 octobre 2026

Reprise des 31 variables et des colonnes complémentaires du classeur PPEF : saisie en six sections, procédures/audiences, personnes détaillées, décisions/peines et biens/valeurs. Import multi-feuilles contrôlé, couverture de colonnes, original complet et lignes sources conservés, blocage des ambiguïtés et des pertes silencieuses. Six états de pilotage, rapports PDF/Excel, réversibilité et prévisions de flux uniquement lorsque l’historique le permet.

[Bilan et limites v0.5](docs/validation_v05.md) · [Correspondances du classeur](docs/ppef_column_mapping.json) · [Planche visuelle](docs/planche_visuelle.html).

Le correctif **v0.5.1 est déployé sur Render** (commit `f05918c`) après sauvegarde réelle vérifiée et comparaison des 21 tables avant/après déploiement. Il renforce l'import sans perte et la confirmation humaine des décisions rédigées en texte libre. Voir le [guide de recette des agents et du superviseur](docs/recette_ppef.md), avec les cas de contrôle et le passage de relais pour Render.

**La v0.5 a passé les contrôles SQLite, navigateur et PostgreSQL 16/18. La sauvegarde réelle v0.4 a été restaurée et comparée dans une base Render isolée avant mise en ligne.** Voir les preuves dans `docs/evidence/v05/`. Aucun import du fichier joint sur le site.

## Évolution v0.4 du 25 octobre 2026

Formulaires et API de juridictions, personnes, infractions, décisions mixtes et mesures avec devise. Enregistrement transactionnel versionné, historique avant/après, rapports juridiques PDF/XLSX, filtres période/juridiction et catalogue des règles de calcul. La validation et l’ajout d’événements partagent désormais le même verrou ; chaque mutation incrémente la version.

Voir [le modèle et les indicateurs](docs/v04_modele_indicateurs.md), [la migration et la reprise](docs/v04_migration_reprise.md) et [le bilan v0.4](docs/validation_v04.md). L’ancien bilan v0.3 reste une preuve historique. L’approbation métier officielle et la recette distante Render restent distinctes des tests techniques.

```bash
python scripts/verify_restore.py
```

Ce contrôle crée et restaure seulement des données synthétiques temporaires. PostgreSQL 16/18, restauration PostgreSQL et tests navigateur ont aussi réussi dans GitHub Actions.

## Modules livrés

- Tableau de bord calculé sur la base, répartition des statuts et dossiers récents.
- Dossiers : création, recherche/pagination, filtres date/année/statut/catégorie via API, consultation, correction motivée et historique avant/après. Contrôle de version envoyé par l’interface.
- Circuit brouillon → soumis → validé ou retour motivé ; validation contrôlée côté serveur.
- Imports CSV/XLSX : aperçu, erreurs, confirmation, historique et import transactionnel. Les aperçus PostgreSQL survivent au redémarrage du service.
- Statistiques provisoires sur dossiers validés ; exports CSV et Excel, rapport PDF par période.
- Règles d’anomalies explicables ; aucun modèle IA/ML ni appel d’IA externe.
- Comptes nominatifs, rôles, désactivation et révocation ; changement de mot de passe ; sessions serveur et cookie HttpOnly/Secure sur Render ; protection CSRF et contrôle d’origine.
- Journal d’audit, écran de paramètres et informations d’exploitation.
- Blueprint Render, Docker non-root, dépendances de production verrouillées et vérifiées par SHA-256.

La passerelle historique `cloud_aggregates/` est conservée séparément. Elle n’est pas déployée par le nouveau blueprint : sa politique de publication et son contrôle de divulgation doivent être validés avant activation.

## Déployer sur Render

Suivre [le guide Render](deploy/RENDER.md). Le fichier [render.yaml](render.yaml) déclare un service web et une base PostgreSQL privée, dans la même région. `/ready` vérifie la base. Aucun stockage de dossiers ne repose sur le disque éphémère du service web. Il n’y a pas de mot de passe administrateur par défaut.

**Adresse historique de démonstration : https://sisa-platform-demo.onrender.com/ . Le contrôle du 22 décembre renvoie HTTP 503. Les preuves v0.5 sont historiques ; elles ne démontrent pas une sauvegarde récente ni la disponibilité actuelle.** Les ressources sont payantes selon les plans choisis ; contrôler tarifs, région et disponibilité dans Render avant création.

## Développement local synthétique

Python 3.12 :

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements-dev.txt -c docs/platform_constraints.txt
SISA_DB_PATH="$PWD/data/synthetic.db" SISA_BACKUP_DIR="$PWD/backups" .venv/bin/python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Pour une base locale autorisée et vide, créer d’abord l’administrateur via `.venv/bin/python scripts/provision_admin.py <identifiant>` (mot de passe saisi deux fois hors historique de commande), ou définir une clé temporaire forte dans l’environnement local et la saisir dans l’interface. Le bootstrap HTTP exige toujours `SISA_BOOTSTRAP_KEY`, y compris en local. Ne jamais réinitialiser une base déjà initialisée. Ouvrir ensuite l’application dans le navigateur et se connecter avec le compte nominatif (mot de passe d’au moins 14 caractères). Créer ensuite les comptes agents/superviseurs dans Utilisateurs. Le modèle CSV est téléchargeable dans Imports ; il contient deux dossiers fictifs. Une base vide est normale : aucun utilisateur ni faux chiffre n’est injecté automatiquement.

En local, `DATABASE_URL` permet de choisir PostgreSQL ; sans cette variable, SQLite est conservé. Sur Render (`SISA_DEPLOYMENT=render`), PostgreSQL et la clé d’initialisation sont obligatoires pour les opérations concernées ; le service refuse tout repli SQLite. La version cloud refuse `SISA_DATA_MODE` différent de `synthetic` ; ce garde-fou ne remplace pas une classification des fichiers par un humain.

## Vérifications

```bash
.venv/bin/python -m pytest -q tests
(cd cloud_aggregates && ../.venv/bin/python -m pytest -q tests)
.venv/bin/python scripts/smoke_synthetic.py
npm ci
npx playwright install chromium
SISA_TEST_PYTHON="$PWD/.venv/bin/python" npm run test:e2e
```

Node et Playwright servent uniquement aux tests navigateur ; aucun build JavaScript ni service Node n’est nécessaire en production. Si Chromium est installé séparément, définir `SISA_CHROMIUM_PATH`. Les deux suites Python sont exécutées dans des processus distincts car chaque application possède un module `app.main`.

Voir [le bilan v0.3](docs/validation_plateforme_render.md), [la conception](docs/plateforme_render.md), [les limites et prochaines étapes](docs/roadmap.md) et [l’audit initial v0.2](docs/audit_initial_sisa.md). Les rapports v0.2 décrivent l’état antérieur et ne remplacent pas le bilan v0.3.

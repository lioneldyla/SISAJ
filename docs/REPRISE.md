# SISAJ — dossier de reprise du 22 décembre 2026

## Mandat et portée
Actualiser la documentation et le suivi du projet à partir des sources accessibles. Aucun changement de code métier, des comptes, des données, de l’hébergement ou des automatismes n’est inclus. Les dossiers judiciaires réels restent exclus de cette version de démonstration.

## Source opérationnelle
- Dépôt : https://github.com/lioneldyla/SISAJ ; branche main.
- Commit applicatif contrôlé : `192f711e997ceae68b986b37a91a54bab9a30204`.
- Version : 0.9.0-demo. Les mentions 0.5.1 et 0.6.1 dans les documents historiques ne désignent pas la version courante.
- Architecture : FastAPI, interface web française, PostgreSQL en hébergement ; SQLite pour les essais locaux. Docker et configuration Render présents.
- Registre de suivi : [PILOTAGE_SISAJ.json](PILOTAGE_SISAJ.json).

## Prévu
Fiabiliser les dossiers, les imports Excel/CSV/JSONL, les personnes, infractions, décisions, mesures et calculs. Préserver les sources, les habilitations et la traçabilité. Vérifier la sauvegarde et la reprise avant une éventuelle bascule. Faire approuver les règles et résultats par les utilisateurs compétents.

## Réalisé et preuves
La [PR 13](https://github.com/lioneldyla/SISAJ/pull/13) a été fusionnée dans le commit applicatif. Le [rapport du 18 novembre](AUDIT_2026-11-18.md) décrit les huit défauts corrigés et les tests alors exécutés : 126 tests applicatifs, quatre tests d’agrégats, qualification sur 1 500 dossiers synthétiques, comparaison de 33 tables après restauration locale. Ces nombres sont un bilan historique, pas un recomptage local du 22 décembre.

Le [run 50850707081](https://github.com/lioneldyla/SISAJ/actions/runs/50850707081) a été consulté directement : les jobs postgresql (16), postgresql (18) et sqlite-browser-restore sont terminés avec succès. La CI vérifie des données de test et des restaurations isolées ; elle ne sauvegarde pas la production. Aucun test applicatif local supplémentaire n’est revendiqué pendant cette actualisation documentaire.

Fonctions présentes dans le socle : registre PPEF, import contrôlé, dossiers et circuit de validation, suivi procédural, tableaux de bord, filtres, exports, contrôles de qualité, profils et espace d’administration. Voir [la qualification v0.9.0](validation_v090.md), les tests et le code.

## Observations d’infrastructure du 22 décembre
| Contrôle | Observation directe | Limite |
| --- | --- | --- |
| URL historique Render, /ready et /health | HTTP 503 | Aucune disponibilité fonctionnelle démontrée |
| Gestion du service Render | Accès refusé au workspace attendu | Déploiement et facturation actuels non lisibles |
| Neon, branche par défaut et branche de migration | Deux branches prêtes ; zéro table publique dans neondb pour chacune | Aucun schéma ni contenu SISAJ restauré dans ces bases |
| Sauvegarde source récente | Aucune archive examinée pendant cette reprise | Export, intégrité et restauration de la source restent à vérifier |
| Cloudflare | Aucun contrôle ni publication dans cette reprise | Aucun site applicatif Cloudflare attesté |

La suspension pour facturation observée en novembre reste un constat historique ; elle ne doit pas être présentée comme un diagnostic de compte reconfirmé aujourd’hui. Le refus d’accès actuel et les réponses 503 sont des faits distincts.

## Évolution non intégrée
La [PR 6](https://github.com/lioneldyla/SISAJ/pull/6), branche codex/security-import-provenance-061, tête `6620b0a04eaf2f6ee0438d8a81c01f46c8460c2d`, est ouverte, en brouillon et non fusionnable au contrôle. Elle propose provisionnement protégé, limitations des connexions et provenance des imports simplifiés. Son historique de tests ne prouve pas la compatibilité avec main actuel. Reprendre les changements utiles après comparaison, résolution des conflits et nouvelle qualification ; ne pas remplacer main par cette ancienne branche.

## Données et validation métier
Le corpus de 1 500 dossiers synthétiques utilisé pour la qualification est distinct des références publiques étrangères. Une référence publique ne constitue pas automatiquement un dossier PPEF complet. Les règles statistiques restent provisoires : clé RP/année/juridiction, dates de population, décisions successives ou mixtes, unités personnes/dossiers, stock, mesures et bases de valorisation nécessitent l’examen des documents institutionnels et l’approbation du greffe.

Les corrections n’ont pas réparé automatiquement les anciennes données. Vérifier, dans une copie autorisée, les infractions égales à 0 ou 1 et les doublons RP/année ; rapprocher les journaux et originaux avant toute correction validée.

## Diligences résiduelles
1. **Accès et sauvegarde source** : rétablir l’accès au service existant, examiner sa configuration et obtenir une archive récente conservée sur un support autorisé ; ne pas créer un service de remplacement pour contourner un problème d’accès.
2. **Restauration isolée** : contrôler le format et l’intégrité de l’archive ; restaurer dans une cible dédiée autorisée ; comparer toutes les tables, contraintes, séquences, pièces et originaux. Aucune suppression ni écrasement de source.
3. **Choix d’hébergement** : dimensionner la cible à partir des mesures réelles ; valider les coûts et les contraintes. Le blueprint gratuit existant est une préparation, pas une migration.
4. **Sécurité et PR 6** : inventorier les écarts avec main, réconcilier les modifications, relancer les tests sur le résultat exact ; conserver les circuits métier.
5. **Recette métier et exploitation** : retrouver les versions de référence TDR/charte, faire valider les scénarios et indicateurs par profil, documenter sauvegardes, restauration, formation et incidents.

Responsable d’exécution : à attribuer. Toute décision institutionnelle, modification sensible ou bascule requiert l’accord du responsable compétent.

## Critère de clôture
Un état de code et une documentation cohérents, une cible effectivement restaurée et comparée, une version déployée identifiée et joignable, ainsi qu’une recette humaine consignée. Tant que ces preuves manquent, ne pas déclarer la migration, la sauvegarde ou la validation métier achevée.


## Jalon P1 du 27 décembre 2026

Voir [rapport ciblé P1](REPRISE_P1_2026-12-27.md). Le service de recette isolée est joignable et son statut public confirme l’initialisation. Les contrôles de cette branche n’autorisent aucune écriture ou migration distante. Les constats du 22 décembre, relatifs à la source historique et aux branches vides alors observées, sont conservés. La PR #6 historique n’est pas fusionnée.

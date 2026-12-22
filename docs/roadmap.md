# Feuille de route SISAJ — 22 décembre 2026

Référence applicative : **0.9.0-demo**, `192f711e997ceae68b986b37a91a54bab9a30204`. [Dossier de reprise](REPRISE.md) et [registre de suivi](PILOTAGE_SISAJ.json). Les résultats du 2 novembre restent disponibles dans l’historique Git.

| Priorité | Écart vérifié ou non résolu | Action attendue | Preuve de clôture |
| --- | --- | --- | --- |
| P0 | URL Render HTTP 503, gestion du workspace refusée | Rétablir l’accès au service existant ; contrôler le déploiement et la base | Service et commit identifiés, readiness réussie |
| P0 | Sauvegarde source récente non examinée | Obtenir un export et sa copie sur support autorisé ; contrôler intégrité et format | Archive conservée et restauration dans une cible isolée |
| P0 | Deux branches Neon sans table publique dans neondb | Restaurer uniquement après préparation et autorisation de cible | Comparaison complète source/cible, pièces et séquences comprises |
| P1 | Corrections PR 13 intégrées ; PR 6 non fusionnable et en brouillon | Comparer et reprendre les apports utiles de provenance et sécurité sur main | Tests serveur, navigateur et PostgreSQL sur la révision consolidée |
| P1 | Anciennes données potentiellement affectées par les défauts corrigés | Examiner les références, infractions 0/1 et doublons dans une copie autorisée | Rapprochement sources/journaux et corrections approuvées |
| P1 | Indicateurs et nomenclatures provisoires | Retrouver TDR/charte de référence ; faire valider les règles | Recette signée par profils et résultats attendus |
| P1 | Migration et nouvel hébergement non établis | Dimensionner la cible ; vérifier quotas, sécurité et coûts | Plan de bascule et de retour, déploiement testé |
| P2 | Sauvegarde planifiée et support indépendant non prouvés | Désigner l’exploitant, définir conservation et alertes | Reçus de sauvegarde et exercice de restauration |
| P2 | Charge et sécurité indépendante non qualifiées | Tester les charges attendues et faire relire les accès | Rapports datés et anomalies traitées |

Le [contrôle CI consulté](https://github.com/lioneldyla/SISAJ/actions/runs/50850707081) est réussi sur le commit applicatif ; aucune sauvegarde de production n’en résulte. Le corpus de 1 500 dossiers est synthétique. Aucune règle métier officielle ne doit être inventée. Aucune suppression de ressource source avant preuve de reprise et autorisation distincte.

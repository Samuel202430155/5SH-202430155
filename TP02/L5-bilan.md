# L5 — Bilan et recommandation

**420-5SH-AA — Veille et intégration technologique**  
**Étudiant :** Samuel LAWSON HETCHELY — **DA :** 202430155  
**Date :** 2026-11-30

## 1. Ce que la veille a révélé

**Axe 1 — Automatisation de l'infrastructure et des workflows TI.** Trois constats ressortent. D'abord, l'intégration d'un nouvel employé est le scénario d'automatisation le plus rentable pour une petite équipe TI : les retours terrain de r/sysadmin (`carnet/S07.md`) confirment que le provisionnement de comptes et de postes est le premier gain mesurable, et que versionner les runbooks dans Git est devenu une pratique courante. Ensuite, l'infrastructure as code devient accessible aux PME sans budget dédié : OpenTofu 1.8 introduit le chiffrement du state sans service externe payant (`carnet/S04.md`), ce qui abaisse la barrière à l'adoption pour une équipe de quatre personnes. Enfin, la veille stratégique montre que l'automatisation doit viser la stabilité autant que la vitesse : le rapport DORA 2026 souligne le temps de restauration comme indicateur clé (`carnet/S10.md`), ce qui nuance l'idée qu'il faut automatiser le plus possible le plus vite possible.

**Axe 2 — CI/CD déclaratif et pipelines programmables.** GitHub Actions reste la plateforme dominante dans le segment PME, avec environ 60 % des offres d'emploi mentionnant des pipelines (`carnet/S08.md`), et continue de s'améliorer (runners plus grands, meilleure concurrence) sans rupture de syntaxe (`carnet/S05.md`). Parallèlement, les plateformes déclaratives évoluent pour combler leur retard sur la réutilisabilité : GitLab introduit des composants réutilisables et une validation locale (`carnet/S11.md`), ce qui nuance la dichotomie déclaratif vs programmable. Enfin, la sécurité des pipelines est un risque concret et immédiat pour une petite équipe : l'avis GitHub sur une action tierce compromise (`carnet/S13.md`) rappelle que pinner par SHA et limiter les permissions sont des pratiques indispensables, indépendamment de l'outil choisi.

**Axe 3 — Dagger (moteur de CI/CD as code).** Dagger offre une testabilité locale réelle et une expérience développeur convaincante : la stabilisation du SDK Python, l'amélioration du cache et la commande `dagger run` (`carnet/S06.md`) abaissent la courbe d'entrée, et un talk KubeCon documente un portage réussi de GitHub Actions vers Dagger en TypeScript (`carnet/S12.md`). Mais la courbe d'apprentissage et le débogage des conteneurs restent les principaux freins : des équipes font marche arrière, souvent à cause d'une mauvaise découpe des fonctions (`carnet/S09.md`). Enfin, l'adoption reste marginale dans le segment PME (moins de 5 % des offres, `carnet/S08.md`), ce qui confirme le positionnement TRIAL du ThoughtWorks Technology Radar.

## 2. Signaux faibles retenus

Trois signaux faibles ont été repérés tôt et conservés. Le besoin d'automatiser les tests des runbooks (`carnet/S07.md`) : encore émergent, mais il deviendra critique à mesure que les scripts d'intégration se multiplient. Les composants réutilisables de GitLab (`carnet/S11.md`) : alternative intermédiaire entre YAML statique et pipeline as code, à surveiller si l'équipe change de plateforme. Enfin, Dagger comme outil à réévaluer dans douze mois (`carnet/S08.md`, `carnet/S12.md`) : la trajectoire est positive (cas documentés, SDK stabilisé), mais le segment PME n'est pas encore mûr; un pilote contrôlé est la bonne stratégie.

## 3. L'évolution du système

Entre le plan de la semaine 4 et la réalité de la semaine 13, le système a bougé sur trois plans. Les axes ont changé de thème : le plan initial (cybersécurité applicative) a été remplacé par l'automatisation TI / CI/CD / Dagger, ce qui a entraîné le remplacement complet des sources et des requêtes booléennes (3 nouvelles alertes Google). Les sources ont été taillées : Hachyderm Mastodon et r/selfhosted ont été rejetées après évaluation CRAAP (autorité et pertinence insuffisantes), JFrog Blog est conservé avec réserve (éditeur intéressé), et les sources primaires (releases GitHub) et stratégiques (DORA) ont pris plus de poids. La routine a été déplacée : le parcours quotidien est passé de 8 h 15 à 17 h 45, la rédaction hebdomadaire du jeudi 19 h au samedi 10 h, et la revue mensuelle du premier lundi au dernier dimanche soir, car les créneaux initiaux n'étaient pas tenables. Le système a ainsi servi : un système qui n'aurait pas bougé aurait été un système inerte.

## 4. Apport de chaque type de veille

La veille sectorielle a fourni l'état des pratiques et les évolutions concrètes des outils (versions, fonctionnalités, compatibilités). La veille stratégique (DORA) a donné la mise en perspective statistique et la priorisation que la veille sectorielle ne donnait pas : elle a permis de hiérarchiser l'automatisation selon la stabilité plutôt que la vitesse. La veille sur les réseaux sociaux et communautés (r/sysadmin, r/selfhosted, Mastodon) a apporté les retours terrain, les signaux faibles et les pièges de débogage que les sources officielles ne publient pas. La veille concurrentielle (offres d'emploi) a révélé l'adoption réelle des outils dans le segment PME, au-delà du marketing des éditeurs. La veille sécurité (avis GitHub) a mis en lumière un risque concret des pipelines déclaratifs. Au total, cinq types de veille ont été couverts : sectorielle, stratégique, réseaux sociaux et communautés, concurrentielle, sécurité.

## 5. Recommandation au gestionnaire

**Technologie à expérimenter : Dagger, en pilote contrôlé sur un pipeline non critique.**

- **Nouveauté :** Dagger permet d'écrire les pipelines en code (Go, Python, TypeScript) et de les exécuter par conteneurs, avec une testabilité locale réelle et un cache partagé (`carnet/S06.md`, `carnet/S12.md`).
- **Pertinence :** directement aligné avec l'axe A2 (pipelines programmables) et complémentaire à GitHub Actions déjà en place; répond à la question de la réutilisabilité et des tests locaux (`carnet/S11.md`).
- **Faisabilité :** la courbe d'apprentissage est réelle mais maîtrisable si on découpe bien les fonctions dès le départ; le SDK Python est stabilisé (`carnet/S06.md`). Le pilote sur un pipeline secondaire limite le risque.
- **Accessibilité :** open source, gratuit, CLI installable localement; documentation et cas d'usage KubeCon disponibles (`carnet/S12.md`).

**En parallèle, conserver GitHub Actions comme standard de production**, avec les bonnes pratiques de sécurité (pin par SHA, permissions minimales) suite à l'avis de sécurité (`carnet/S13.md`), et réévaluer Dagger dans douze mois selon l'adoption dans le segment PME (`carnet/S08.md`). Ne pas migrer les pipelines critiques tant que le pilote n'a pas fait ses preuves.
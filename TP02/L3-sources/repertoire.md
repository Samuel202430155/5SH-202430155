# Répertoire de sources — L3

**15 sources**, tirées des flux réellement suivis dans Inoreader (export `Inoreader Feeds 20261009.xml`).
Couvre ≥ 4 types de sources : documentation officielle, blogue officiel, média spécialisé, rapport sectoriel, communauté, source primaire, vidéo technique, réseau social.
Parmi les 15 : **6 fiches CRAAP** (voir `craap/`), dont 2 sources rejetées/déclassées, 1 source de réseau social/communauté, 1 source stratégique.

| # | Titre | URL | Éditeur | Type de source | Axe | Type de veille | CRAAP | Décision |
|---|---|---|---|---|---|---|---|---|
| 1 | OpenTofu Blog | https://opentofu.org/blog | OpenTofu (Linux Foundation) | Blogue officiel | A1 | Sectorielle | — | — |
| 2 | Red Hat Blog | https://www.redhat.com/en/blog | Red Hat | Blogue officiel | A1 | Sectorielle | — | — |
| 3 | r/devops | https://www.reddit.com/r/devops/.rss | Communauté Reddit | Communauté | A1/A2 | Réseaux sociaux | 16/25 | Retenue avec réserve |
| 4 | r/sysadmin | https://www.reddit.com/r/sysadmin/.rss | Communauté Reddit | Communauté | A1 | Réseaux sociaux | — | — |
| 5 | Hachyderm (Mastodon) | https://hachyderm.io/@hachyderm.rss | Praticien infra (individu) | Réseau social professionnel | A1 | Réseaux sociaux | 13/25 | Rejetée |
| 6 | The GitHub Blog (Actions) | https://github.blog/feed/ | GitHub | Documentation officielle | A2 | Sectorielle | — | — |
| 7 | GitLab Major Releases | https://about.gitlab.com/releases.xml | GitLab | Source primaire (releases) | A2 | Sectorielle | — | — |
| 8 | CircleCI Blog | https://circleci.com/blog/feed.xml | CircleCI | Blogue officiel | A2 | Sectorielle | — | — |
| 9 | JFrog Blog | https://jfrog.com/blog/feed/ | JFrog | Engineering blog (éditeur intéressé) | A2 | Sectorielle | 17/25 | Retenue avec réserve |
| 10 | CNCF (YouTube) | https://www.youtube.com/feeds/videos.xml?channel_id=UCvqbFHwN-nwalWPjPUKpvTA | CNCF | Vidéo technique | A2/A3 | Sectorielle | — | — |
| 11 | dagger/dagger releases | https://github.com/dagger/dagger/releases.atom | Dagger (éditeur) | Source primaire | A3 | Sectorielle | 23/25 | Retenue |
| 12 | r/selfhosted | https://www.reddit.com/r/selfhosted/.rss | Communauté Reddit | Communauté | A3 | Réseaux sociaux | 12/25 | Rejetée |
| 13 | Kubernetes releases | https://github.com/kubernetes/kubernetes/releases.atom | Kubernetes (CNCF) | Source primaire | A3 | Sectorielle | — | — |
| 14 | DORA State of DevOps | https://dora.dev/index.xml | Google Cloud (DORA) | Rapport sectoriel | Stratégique | Stratégique | 24/25 | Retenue |
| 15 | InfoQ | https://www.infoq.com/feed/ | InfoQ (C4Media) | Média spécialisé | Stratégique | Sectorielle | — | — |

### Notes

- Sources également suivies mais non retenues au répertoire (bruit ou hors axes) : Azure DevOps Blog, The New Stack, Stack Overflow Blog, r/hashicorp, commits `dagger/dagger`.
- Alertes Google (3, en flux RSS) et l'infolettre (1) sont conservées comme agrégateurs, non listées individuellement.
- Les 6 fiches CRAAP détaillées sont dans `craap/fiche-01.md` à `fiche-06.md`.
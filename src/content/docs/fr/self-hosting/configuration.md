---
title: Services locaux
description: Vérifiez quels ports et quels processus la Community preview nécessite.
verifiedAgainst: 99b5ae6
sidebar:
  order: 3
sourceHash: f0f0146feef1
---

Exécutez les commandes depuis la racine du dépôt Core. Ne démarrez qu'une seule copie de l'espace de travail de développement à la fois.

| Service           | Port local | Commande de démarrage |
| ----------------- | ---------- | --------------------- |
| Studio            | 3391       | `bun run dev`         |
| API               | 3390       | `bun run dev`         |
| PostgreSQL        | 54329      | `bun run dev`         |
| Redis             | 16379      | `bun run dev:packs`   |
| Stockage d'objets | 19000      | `bun run dev:packs`   |
| Paper             | 25579      | `bun run paper`       |

La commande des packs démarre aussi l'API et Studio. Arrêtez le processus de l'éditeur avant de passer à elle. Gardez ensemble les volumes Docker et le répertoire privé `.local` de la copie du dépôt. Toute personne sur la même machine qui dispose de l'URL d'un pack de ressources terminé peut récupérer ce pack.

Consultez les [scripts de développement](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/scripts) pour les définitions des services, et [l'exploitation](/fr/self-hosting/operations/) pour le redémarrage et la récupération.

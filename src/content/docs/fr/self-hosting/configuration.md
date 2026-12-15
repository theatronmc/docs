---
title: Services locaux
description: Voyez quel port utilise chaque service local, quelle commande le démarre et ce qu'il faut garder privé avec la Community preview sur votre machine.
verifiedAgainst: 99b5ae6
sidebar:
  order: 3
sourceHash: fcf218be1ab6
---

Exécutez les commandes depuis la racine du dépôt Core. Ne démarrez qu'une seule copie de l'espace de travail de développement à la fois.

## Ports et commandes

| Service           | Port local | Commande de démarrage |
| ----------------- | ---------- | --------------------- |
| Studio            | 3391       | `bun run dev`         |
| API               | 3390       | `bun run dev`         |
| PostgreSQL        | 54329      | `bun run dev`         |
| Redis             | 16379      | `bun run dev:packs`   |
| Stockage d'objets | 19000      | `bun run dev:packs`   |
| Paper             | 25579      | `bun run paper`       |

## Quelle commande utiliser

- `bun run dev` démarre Studio, l'API et PostgreSQL. Utilisez-la pour une session limitée à l'éditeur.
- `bun run dev:packs` démarre aussi l'API et Studio, ainsi que Redis et le stockage d'objets. Arrêtez le processus de l'éditeur avant de passer à elle. Utilisez-la quand vous [reliez Paper](/fr/self-hosting/linking-servers/).
- `bun run paper` démarre le serveur Paper local. Exécutez-la dans un second terminal.

## Gardez vos données privées

Gardez ensemble les volumes Docker et le répertoire privé `.local` de la copie du dépôt. Toute personne sur la même machine qui dispose de l'URL d'un pack de ressources terminé peut récupérer ce pack. Gardez les services de développement sur la boucle locale et ne redirigez jamais le port de Paper.

## Plus de détails

Consultez les [scripts de développement](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/scripts) pour les définitions des services, et [l'exploitation](/fr/self-hosting/operations/) pour le redémarrage et la récupération.

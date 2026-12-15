---
title: Lancer Studio en local
description: Installez les prérequis, démarrez l'éditeur et l'API de la Community preview depuis le dépôt Core et connectez-vous à votre espace Studio local.
verifiedAgainst: 99b5ae6
sidebar:
  order: 2
sourceHash: c6665c16fd78
---

Ce guide démarre l'éditeur et l'API de la Community preview sur votre propre machine. Vous n'avez pas besoin d'un serveur Minecraft.

## Avant de commencer

Utilisez macOS ou Linux avec :

- Git
- Bun 1.4.2
- Node.js 24
- Un moteur Docker en cours d'exécution avec Compose v2 sur un socket Unix local

## Démarrer l'espace de travail

Clonez le dépôt, passez à la révision sur laquelle ce guide a été vérifié et démarrez l'espace de travail.

```sh
git clone https://github.com/theatronmc/theatron.git
cd theatron
git switch --detach 99b5ae65097aba4954cd39a77c42dcb2ef2b05f6
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

La commande `bun run dev` démarre Studio, l'API et PostgreSQL. Consultez les [services locaux](/fr/self-hosting/configuration/) pour leurs ports.

## Se connecter

Ouvrez [Studio](http://127.0.0.1:3391/login). Connectez-vous avec `owner@example.test` en utilisant le mot de passe de `.local/owner`. Gardez ce dossier privé. Il contient aussi le matériel de signature de votre espace de travail. Utilisez uniquement des données d'exemple.

Si vous perdez le mot de passe, suivez [Récupérer le propriétaire](/fr/self-hosting/operations/#récupérer-le-propriétaire).

## Arrêter et rouvrir

Appuyez sur Ctrl+C pour arrêter l'API et Studio. Exécutez `bun run dev:stop` pour arrêter les services locaux. Depuis la même copie du dépôt, `bun run dev` rouvre votre espace de travail.

## Suite

[Reliez un serveur Paper local](/fr/self-hosting/linking-servers/) ou [vérifiez les ports](/fr/self-hosting/configuration/).

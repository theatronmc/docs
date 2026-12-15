---
title: Lancer Studio en local
description: Démarrez l'éditeur Community et connectez-vous à un espace de travail local.
verifiedAgainst: 99b5ae6
sidebar:
  order: 2
sourceHash: e506a928c4b9
---

Utilisez macOS ou Linux avec Git, Bun 1.4.2, Node.js 24 et un moteur Docker en cours d'exécution avec Compose v2 sur un socket Unix local.

```sh
git clone https://github.com/theatronmc/theatron.git
cd theatron
git switch --detach 99b5ae65097aba4954cd39a77c42dcb2ef2b05f6
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Ouvrez [Studio](http://127.0.0.1:3391/login). Connectez-vous avec `owner@example.test` en utilisant le mot de passe de `.local/owner`. Gardez ce dossier privé. Il contient aussi le matériel de signature de votre espace de travail.

Appuyez sur Ctrl+C pour arrêter l'API et Studio. Exécutez `bun run dev:stop` pour arrêter les services locaux. Depuis la même copie du dépôt, `bun run dev` rouvre votre espace de travail.

Ensuite, [reliez un serveur Paper local](/fr/self-hosting/linking-servers/) ou [vérifiez les ports](/fr/self-hosting/configuration/).

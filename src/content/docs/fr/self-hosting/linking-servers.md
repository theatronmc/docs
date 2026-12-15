---
title: Relier Paper
description: Reliez un serveur Paper 1.21.4 local à Studio, publiez un Flow qui envoie un message de bienvenue et voyez-le dans le chat en rejoignant le serveur.
verifiedAgainst: 99b5ae6
sidebar:
  order: 4
sourceHash: c461d6be82ed
---

Ce guide relie un serveur Paper 1.21.4 local à votre espace de travail et lui publie un message de bienvenue. La page [Community preview](/fr/self-hosting/overview/) compare les configurations.

## Avant de commencer

- [Créez un espace de travail](/fr/self-hosting/install/).
- Installez JDK 21 et définissez `JAVA_HOME` et votre chemin dans les deux terminaux.
- Arrêtez l'éditeur avec Ctrl+C.

## Démarrer les services

Depuis la racine du dépôt, exécutez

```sh
bun run dev:packs
```

Laissez cette commande tourner.

## Compiler le plugin et récupérer Paper

Dans un autre terminal, depuis le même répertoire, compilez le plugin et récupérez les JAR du serveur et des fournisseurs épinglés.

```sh
bun run build:paper
bun run paper:fetch
```

L'étape de récupération utilise curl et vérifie les fichiers. Pour une installation manuelle, consultez la [liste des fichiers et les sommes de contrôle](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#publish-to-a-local-paper-server). Si un téléchargement échoue, consultez [Vérifier un téléchargement échoué](/fr/self-hosting/operations/#vérifier-un-téléchargement-échoué).

## Accepter l'EULA et démarrer Paper

Lisez l'[EULA de Minecraft](https://www.minecraft.net/eula). Si vous l'acceptez, créez `.local/paper/eula.txt` contenant `eula=true`. Exécutez `bun run paper`. Ce serveur utilise l'authentification hors ligne. Toute personne sur votre ordinateur peut le rejoindre. Ne redirigez jamais son port.

## Relier et publier

1. Dans Studio, sélectionnez **Connect my server**, saisissez un nom et choisissez **Create and connect**. Exécutez la commande de liaison générée dans la console Paper. Traitez le jeton comme privé.
2. Une fois le serveur en ligne dans Studio, saisissez `stop` dans la console Paper. Exécutez `bun run paper:flow`, puis `bun run paper` dans le même terminal. Cela charge les extensions de l'exemple.
3. Dans **Studio → Flow**, créez la première page. Ajoutez **Player arrives** et **Send message**. Reliez **out** à **Run**, saisissez une salutation et enregistrez la page.
4. Ouvrez **Publish**, vérifiez les modifications et sélectionnez **Publish without a message**. Attendez que la mise à jour soit appliquée.

## Rejoindre le serveur

Rejoignez `127.0.0.1:25579` avec Minecraft Java 1.21.4 et acceptez le pack de ressources. Cherchez votre salutation dans le chat.

## Arrêter et redémarrer

Consultez l'[exploitation](/fr/self-hosting/operations/) pour arrêter et redémarrer cette configuration.

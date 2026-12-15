---
title: Community preview
description: Choisissez d'exécuter Studio seul ou un monde de test Paper local jouable, et voyez ce qu'il faut préparer avant de configurer la Community preview.
verifiedAgainst: 99b5ae6
sidebar:
  order: 1
sourceHash: e32115515a94
---

La Community preview s'exécute sur votre propre machine. Choisissez la configuration qui correspond à ce que vous voulez essayer.

## Choisir une configuration

| Configuration         | Ce que vous obtenez                                                                                                                                                             | Guide                                               |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Éditeur seul          | Studio et l'API. Vous pouvez explorer l'éditeur et tester une modification sans lancer Minecraft. Docker exécute les services locaux de support.                                | [Lancer Studio en local](/fr/self-hosting/install/) |
| Monde de test jouable | Ajoute un worker de packs, un stockage, le plugin et un serveur Paper 1.21.4 local, pour voir une modification dans le jeu. La première compilation télécharge des dépendances. | [Relier Paper](/fr/self-hosting/linking-servers/)   |

Bun et Node exécutent l'application depuis votre copie du dépôt.

## Avant de commencer

- macOS ou Linux.
- Git, Bun 1.4.2 et Node.js 24.
- Un moteur Docker en cours d'exécution avec Compose v2 sur un socket Unix local.
- Pour le monde de test jouable, il faut aussi JDK 21 et un client Minecraft Java 1.21.4.

## Gardez-le en local

Gardez les services de développement sur la boucle locale. Le serveur d'exemple utilise l'authentification hors ligne : ne redirigez donc jamais son port. Gardez le répertoire `.local` privé, car il contient le matériel de signature de votre espace de travail. Pour les serveurs publics, le [produit hébergé](https://www.theatronmc.com/) a une configuration distincte.

## Quelle révision suivent ces pages

Ces étapes suivent [Core 99b5ae6](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6). Pour une autre révision, utilisez le guide de contribution de votre copie du dépôt.

## Suite

- [Services locaux](/fr/self-hosting/configuration/) liste les ports et la commande qui démarre chaque service.
- [Redémarrer et récupérer](/fr/self-hosting/operations/) explique comment arrêter, redémarrer et récupérer le propriétaire local.
- [État des versions](/fr/project-status/) indique ce que comprend la preview et sous quelle licence elle est publiée.

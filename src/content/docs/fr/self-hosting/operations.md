---
title: Redémarrer et récupérer
description: Rouvrez la preview, réinitialisez le mot de passe du propriétaire local et vérifiez les dépendances de Paper.
verifiedAgainst: 99b5ae6
sidebar:
  order: 5
sourceHash: 3f7b9bbd6efb
---

## Arrêter et redémarrer

Saisissez `stop` dans la console Paper et attendez l'arrêt. Appuyez sur Ctrl+C dans le terminal qui exécute Studio. Exécutez `bun run dev:stop` depuis la racine du dépôt. Conservez les volumes et le répertoire `.local`.

Pour une session limitée à l'éditeur, utilisez `bun run dev`. Pour un serveur relié, utilisez `bun run dev:packs` et démarrez `bun run paper` dans un second terminal. Recompilez le plugin après avoir modifié son code. Exécutez `bun run paper:flow` après avoir recompilé les extensions d'exemple. Des octets d'extension modifiés exigent une nouvelle version.

## Récupérer le propriétaire

Essayez d'abord le mot de passe de `.local/owner`. Si vous avez besoin d'un remplacement, arrêtez l'API et Studio. Depuis la même copie du dépôt, exécutez `bun run owner:recover`. Cela lève le verrouillage du propriétaire local et remplace le fichier de mot de passe. Redémarrez Studio et reconnectez-vous.

En cas d'interruption, conservez `.local/owner.next` en privé avant de réessayer. Il peut contenir le nouveau mot de passe. Suivez la [procédure de récupération](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#recover-the-local-owner). La récupération du mot de passe ne peut pas restaurer une base de données perdue.

## Vérifier un téléchargement échoué

Relancez `bun run paper:fetch` après une interruption du réseau. Si un fichier local échoue à la vérification, mettez le fichier non conforme de côté avant de réessayer. Laissez les sommes de contrôle en place.

## Suite

- [Services locaux](/fr/self-hosting/configuration/) liste les ports et la commande qui démarre chaque service.
- [Relier Paper](/fr/self-hosting/linking-servers/) décrit la configuration d'un serveur local relié.
- [Dépannage](/fr/troubleshooting/) traite un changement publié qui n'apparaît pas.

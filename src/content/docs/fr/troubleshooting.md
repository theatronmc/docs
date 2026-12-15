---
title: Dépannage
description: Corrigez un serveur qui ne se met pas en ligne et un changement publié qui n'apparaît pas dans le jeu.
sidebar:
  order: 1
sourceHash: 79cd58cddc96
---

## Le serveur ne se met pas en ligne après la liaison

Passez ces causes en revue. Chacune empêche le plugin d'atteindre Theatron.

- **Le serveur utilise Paper.** Les serveurs Spigot et vanilla ne peuvent pas charger le plugin. Comparez votre version aux [versions Paper prises en charge](/fr/extensions/compatibility/#cibles-paper).
- **Le plugin est dans le dossier `plugins`**, et vous avez redémarré le serveur après l'avoir ajouté.
- **Vous avez exécuté la commande** dans la console, ou dans le jeu en tant qu'opérateur.
- **La commande est récente.** Une commande de liaison fonctionne pendant 15 minutes. Sélectionnez **New command** dans Studio et exécutez la nouvelle.
- **Le serveur peut accéder à Internet.** Si votre serveur est derrière un pare-feu, autorisez les connexions sortantes sur le port 443 vers `engine.theatronmc.com`.

Si un serveur qui s'était déjà connecté apparaît comme **Offline**, le plugin ne répond pas. Redémarrez le serveur Minecraft. Studio se met à jour tout seul quand le plugin se reconnecte.

## Un changement publié n'apparaît pas

- **Vérifiez que vous avez publié.** Une page enregistrée est un brouillon. Consultez [brouillons et publication](/fr/concepts/drafts-and-publishing/).
- **Vérifiez l'état.** Si **Publish** indique **Blocked**, corrigez d'abord les problèmes listés. S'il indique **Restart needed**, redémarrez le serveur Minecraft.
- **Vérifiez la livraison.** L'historique indique si une publication est en attente, échouée ou en ligne. Relancez de là une livraison échouée.
- **Vérifiez que le serveur est en ligne.** Un serveur hors ligne reçoit le changement à son retour.
- **Vérifiez le pack de ressources.** Un changement avec des textures personnalisées demande un pack, et les joueurs doivent l'accepter. Quittez le serveur, rejoignez-le de nouveau et acceptez le pack.
- **Vérifiez le nœud.** Un nœud que votre serveur ne sait pas encore exécuter reste dans le brouillon et ne peut pas être publié. Consultez [l'origine des nœuds](/fr/concepts/flow/#origine-des-nœuds).

## Une extension ne se charge pas

Cela concerne les extensions que vous avez installées. Consultez les [états bloqués](/fr/extensions/lifecycle-and-threading/#états-bloqués) pour connaître les raisons et les solutions.

## Toujours bloqué

Posez votre question sur le [Discord de Theatron](https://discord.gg/theatronmc). Signalez un problème de sécurité en privé, comme l'explique la [politique de sécurité](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/SECURITY.md).

Si vous faites tourner Theatron sur votre propre machine, lisez [l'exploitation](/fr/self-hosting/operations/).

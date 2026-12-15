---
title: Compatibilité
description: Cibles Paper, ABI d'exécution, versions de Java et de Kotlin, et prérequis du serveur qu'une extension doit respecter pour se charger.
sidebar:
  order: 4
sourceHash: cd4f429c85fc
---

Une extension ne se charge que si sa compilation correspond au serveur. Cette page explique ce qui doit correspondre.

## Cibles Paper

Un JAR est compilé pour une seule cible Paper. Le plugin Theatron prend en charge ces cibles :

| Cible           | Minecraft | Java pour la compilation |
| --------------- | --------- | ------------------------ |
| `paper-1.21.4`  | 1.21.4    | 21                       |
| `paper-1.21.6`  | 1.21.6    | 21                       |
| `paper-1.21.7`  | 1.21.7    | 21                       |
| `paper-1.21.8`  | 1.21.8    | 21                       |
| `paper-1.21.10` | 1.21.10   | 21                       |
| `paper-1.21.11` | 1.21.11   | 21                       |
| `paper-26.1.2`  | 26.1.2    | 25                       |
| `paper-26.2`    | 26.2      | 25                       |
| `paper-26.3`    | 26.3      | 25                       |

Cette liste provient des [cibles du plugin](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/apps/plugin/targets.json) de Core 99b5ae6. Le SDK avec lequel vous compilez détermine quelles cibles existent. Quand une cible déclarée n'est pas prise en charge, la compilation échoue et liste celles qui le sont.

`./gradlew build` empaquette la première cible listée. Choisissez-en une autre avec `-Ptheatron.target=<target>`. Chaque cible obtient son propre JAR, `.release.json` et `.catalog.json` dans `build/libs/`.

## ABI d'exécution

Chaque version du SDK implémente une seule ABI d'exécution. Theatron ne charge une extension que si son ABI est exactement celle de l'hôte. Il n'y a ni plage ni compatibilité entre ABI.

Si vous passez à un SDK avec une autre ABI sans porter votre code, la compilation s'arrête et vous le signale. Après le portage, mettez à jour `theatronAbi`.

## Versions dans le modèle

Le modèle définit chaque version une seule fois, dans `gradle.properties`.

| Propriété         | Signification                                                                             |
| ----------------- | ----------------------------------------------------------------------------------------- |
| `theatronVersion` | La version de Theatron dont le SDK et le plugin Gradle servent à compiler les extensions. |
| `theatronAbi`     | L'ABI d'exécution que ce SDK implémente.                                                  |
| `kotlinVersion`   | Le compilateur Kotlin. Il doit être égal ou plus récent que le Kotlin de l'hôte.          |

Le wrapper Gradle définit la version de Gradle, et elle correspond à celle de Core.

## Prérequis du serveur

Une extension ne s'exécute que si les contrats de module qu'elle nomme sont disponibles. Les deux exemples du modèle nomment le contrat Flow, `theatron:flow`. Quand le module Flow n'est pas chargé, les exemples sont refusés avec `dependency_unresolved`.

Les déclencheurs de région dans un flow nécessitent le module Regions de Theatron, qui nécessite WorldGuard et WorldEdit. Le module Flow lui-même n'en a pas besoin.

L'exemple LuckPerms nécessite aussi LuckPerms dans sa plage déclarée.

## Kotlin

L'hôte fournit une seule bibliothèque standard Kotlin. Le plugin Theatron compile votre code à la version de langage et d'API du Kotlin de l'hôte. Un compilateur plus récent ne peut pas émettre d'appels que la bibliothèque de l'hôte n'a pas. Un compilateur plus ancien que celui de l'hôte fait échouer la compilation.

## Ce que contient le JAR

Uniquement vos classes, `extension.json` et `theatron-extension-runtime.json`. N'incluez pas le SDK, les contrats de module, Gson, la bibliothèque standard Kotlin, l'API Paper ni l'API d'un fournisseur. Ils sont en compilation seule, car le serveur les fournit.

## Ce qui fait échouer la compilation

`check`, et donc `build`, exécute `checkTheatronCompatibility`. Elle échoue quand :

- l'ABI déclarée diffère de l'ABI du SDK ;
- une cible déclarée n'est pas prise en charge par le SDK ;
- la cible sélectionnée ne fait pas partie des cibles déclarées du module.

La compilation échoue aussi quand le descripteur du blueprint n'est pas valide, quand l'identifiant de l'extension ne commence pas par le `namespace` du module, et quand votre Kotlin est plus ancien que celui de l'hôte.

## Suite

- [Créer votre première extension](/fr/extensions/quickstart/) pour les étapes de compilation et d'installation.
- [Cycle de vie et threads](/fr/extensions/lifecycle-and-threading/) pour ce qui bloque une extension sur le serveur.
- [Fournisseurs et licences](/fr/extensions/providers-and-licensing/) pour les plugins, comme LuckPerms, qu'une extension appelle.

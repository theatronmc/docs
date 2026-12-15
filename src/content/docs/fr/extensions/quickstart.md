---
title: Créer votre première extension
description: Compilez le modèle Kotlin en JAR, installez-le sur un serveur Paper et vérifiez que Theatron le charge.
sidebar:
  order: 2
sourceHash: 21fffb305478
---

Le [modèle d'extension](https://github.com/theatronmc/extension-template) contient deux exemples indépendants. Le module `basic` enregistre un événement d'arrivée avec une sortie typée de joueur, et une action de salutation avec une entrée de texte modifiable. Le module `luckperms` enregistre une condition et une action qui appellent l'API de LuckPerms.

## Avant de commencer

- JDK 21 pour exécuter Gradle.
- Un serveur Paper relié à Theatron. Consultez [relier Minecraft](/fr/getting-started/link-minecraft/).
- La version exacte de Paper de votre serveur. Exécutez `/version` dans la console si vous n'êtes pas sûr.

## Compiler

Téléchargez ou clonez le modèle. Dans le dossier qui contient `gradlew`, exécutez :

```sh
./gradlew build -Ptheatron.target=paper-1.21.4
```

Remplacez `paper-1.21.4` par la cible de votre serveur. Consultez les [cibles Paper](/fr/extensions/compatibility/#cibles-paper). Le wrapper télécharge le SDK de Theatron et son plugin Gradle depuis le dépôt Maven public.

Chaque module écrit un JAR léger, une enveloppe de version et une entrée de catalogue dans `build/libs/`. La cible fait partie du nom de chaque fichier. L'enveloppe enregistre la cible, les empreintes du manifeste et de l'artefact, l'espace de noms de l'éditeur et la révision des sources.

## Installer

1. Copiez le JAR de votre cible dans `plugins/Theatron/extensions/local/`.
2. Exécutez `/theatron extensions reload`.
3. Exécutez `/theatron extensions <id>` avec l'identifiant de l'extension pour voir son état.

L'exemple LuckPerms nécessite LuckPerms dans la plage `5.4..<6`.

## L'utiliser dans Flow

Pour le module `basic`, reliez **When a player joins** à **Greet** et **Player name** à **Player name**. Définissez le texte de salutation, publiez, puis rejoignez de nouveau le serveur. Le message du chat contient votre nom.

## Personnaliser l'extension

Renommez l'exemple avant de publier quoi que ce soit.

| Élément                     | Où le modifier                                                                                           |
| --------------------------- | -------------------------------------------------------------------------------------------------------- |
| Espace de noms de l'éditeur | `namespace` dans le fichier de build racine, et le préfixe de chaque identifiant d'extension et d'entrée |
| Package Kotlin              | Les fichiers et dossiers source, et le nom de la classe `blueprint` dans chaque module                   |
| Noms des artefacts          | `artifactName` dans le fichier de build de chaque module                                                 |
| Modules                     | Les dossiers des modules et `include(...)` dans `settings.gradle.kts`                                    |

## Créer avec un assistant IA

Ouvrez le dossier qui contient `gradlew` dans votre assistant de programmation et décrivez le comportement voulu dans votre langue. Le modèle inclut des [instructions pour les assistants](https://github.com/theatronmc/extension-template/blob/main/AGENTS.md).

## Vérifier chaque cible

Listez les cibles et compilez chacune :

```sh
./gradlew -q printTheatronTargets | while IFS= read -r target; do
  ./gradlew build "-Ptheatron.target=$target" || exit
done
```

Confirmez ensuite que la vérification de compatibilité détecte une incompatibilité d'ABI. Cette commande doit échouer :

```sh
./gradlew checkTheatronCompatibility -PtheatronAbi=6
```

## Suite

Lisez [cycle de vie et threads](/fr/extensions/lifecycle-and-threading/) avant d'ajouter des écouteurs, des tâches planifiées ou des appels à d'autres plugins.

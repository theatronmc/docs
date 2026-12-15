---
title: Fournisseurs et licences
description: Appelez un autre plugin Paper depuis une extension, déclarez-le comme fournisseur, gérez son absence et respectez les termes de licence.
sidebar:
  order: 5
verifiedAgainst: 99b5ae6
sourceHash: ea5946d60207
---

Un fournisseur est un autre plugin Paper dont une extension appelle directement l'API. Le module `luckperms/` du modèle en est un exemple. Rien dans Theatron ne dépend de LuckPerms.

## Déclarer un fournisseur

Ajoutez deux éléments au `build.gradle.kts` du module :

```kotlin
dependencies {
    compileOnly("net.luckperms:api:5.4")
}

theatron {
    extension {
        paper {
            dependency("LuckPerms", "5.4..<6")
        }
    }
}
```

- `compileOnly` donne l'API au compilateur sans l'empaqueter. Le plugin fournisseur apporte ses classes sur le serveur.
- `dependency(plugin, range)` nomme le plugin tel que Paper le connaît, c'est-à-dire son `name` dans `plugin.yml` ou `paper-plugin.yml` (comparé sans tenir compte de la casse), et les versions que l'extension accepte.

| Plage        | Accepte                    |
| ------------ | -------------------------- |
| (omise)      | N'importe quelle version.  |
| `5.4..`      | 5.4 ou plus récent.        |
| `5.4..<6`    | De 5.4 jusqu'à 6 exclu.    |
| `5.4..<=5.9` | De 5.4 jusqu'à 5.9 inclus. |

Les versions sont des nombres séparés par des points, avec un à quatre composants, et un composant manquant compte pour zéro. Les déclarations arrivent dans `extension.json` sous `providers` : 16 au maximum, une par plugin.

Votre extension voit l'API de l'hôte et les classes des plugins qu'elle déclare et qui ont été résolus. Les classes des autres plugins lui sont invisibles, déclarez donc chaque plugin que vous appelez.

## Fournisseurs absents ou incompatibles

Theatron résout les fournisseurs quand il active l'extension, une fois que tous les plugins sont activés :

- Un plugin absent ou désactivé bloque l'extension avec `provider_missing`.
- Une version hors de la plage, ou que Theatron ne peut pas lire, la bloque avec `provider_incompatible`.

Seules les extensions qui déclarent le plugin sont bloquées. Le reste du serveur et les autres extensions fonctionnent. Les graphes qui utilisent une extension bloquée sont ignorés et signalés dans Flow Check. Installez ou mettez à jour le plugin, puis exécutez `/theatron extensions reload` pour que les extensions locales réessaient.

Écrivez `initialize` pour qu'il échoue bruyamment quand l'API est inutilisable, comme le fait `LuckPermsProvider.get()`, et ne laisse pas d'entrées qui ne font silencieusement rien.

## Ce que les exemples font à un serveur

| Entrée                 | Effet sur le serveur                                                                                                                                                       |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Player joins (example) | Écoute les arrivées de joueurs. Ne change rien.                                                                                                                            |
| Greet the player       | Envoie un message de chat au joueur.                                                                                                                                       |
| Player is in group     | Lit l'appartenance à un groupe LuckPerms. Ne change rien.                                                                                                                  |
| Add player to group    | Ajoute le joueur à un groupe LuckPerms. Un groupe peut porter n'importe quelle permission, y compris administrative, donc un graphe qui utilise ce nœud peut les accorder. |

Gardez un tableau comme celui-ci dans le README de votre propre extension, afin que les opérateurs sachent ce qu'ils installent.

## N'incluez jamais de JAR tiers

Gardez chaque API de fournisseur en `compileOnly`. Inclure l'API d'un autre plugin dans votre JAR charge une seconde copie de ses classes, plante à l'exécution quand les versions diffèrent, et peut enfreindre la licence de l'API. Les règles de JAR de Theatron refusent aussi les classes dupliquées du SDK, de Kotlin et de Gson.

## Licences

- Le modèle est sous licence MIT, et votre extension peut utiliser la licence de votre choix.
- L'API de LuckPerms (`net.luckperms:api`) est sous licence MIT. La compiler avec elle ne place pas son code dans votre JAR.
- Vérifiez la licence de l'API de tout plugin avant de dépendre de lui. Certaines restreignent son utilisation ou sa redistribution. `compileOnly` évite de la redistribuer, mais les conditions d'utilisation s'appliquent toujours à votre extension.

## À lire aussi

- [Cycle de vie et threads](/fr/extensions/lifecycle-and-threading/)
- [Compatibilité](/fr/extensions/compatibility/)

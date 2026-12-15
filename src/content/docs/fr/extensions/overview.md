---
title: Présentation des extensions
description: Ce qu'est une extension Theatron, ce qu'elle peut ajouter à Flow, et comment les extensions sont créées, installées et approuvées.
sidebar:
  order: 1
sourceHash: 150d686b8820
---

Une extension est une bibliothèque Kotlin qui ajoute des entrées à Flow : événements, conditions, valeurs, actions et comportements. Les créateurs relient ensuite ces entrées dans Studio, comme n'importe quel nœud intégré.

Les extensions peuvent aussi relier Flow à d'autres plugins Minecraft. Le [modèle de départ](https://github.com/theatronmc/extension-template) inclut un exemple qui appelle l'API de LuckPerms. Lisez [Fournisseurs et licences](/fr/extensions/providers-and-licensing/) pour déclarer un tel plugin et vérifier les conditions de licence.

## Comment une extension est construite

Une extension comporte deux classes :

- Le **blueprint** ne s'exécute qu'à la compilation. Il décrit l'extension : son identifiant, sa version, les contrats de module qu'elle utilise, et ses entrées avec leurs champs et leurs ports. Gradle transforme cette description en `extension.json`.
- Le **runtime** est chargé sur le serveur. Il enregistre un exécuteur pour chaque entrée déclarée par le blueprint.

Le SDK et son plugin Gradle sont des sources sous licence [Apache-2.0](https://github.com/theatronmc/extension-sdk/blob/main/LICENSE). Le groupe Gradle est `com.apeyron.theatron` et l'identifiant du plugin est `com.apeyron.theatron.extension`.

## Compiler, installer, recharger

1. [Compilez un JAR](/fr/extensions/quickstart/) pour la cible Paper de votre serveur.
2. Copiez-le dans `plugins/Theatron/extensions/local/`.
3. Exécutez `/theatron extensions reload`.

Le chargeur garde actives les extensions inchangées et remplace celles qui ont changé. Les extensions officielles ne changent qu'au redémarrage du serveur.

## Confiance

Les extensions locales ne sont ni signées ni isolées dans un bac à sable. Elles s'exécutent avec les droits de n'importe quel plugin Paper, et elles peuvent utiliser l'API Paper, d'autres plugins, le système de fichiers et le réseau. N'installez que des builds issus de sources de confiance.

L'espace de noms `theatron:` est réservé aux extensions officielles. Choisissez votre propre espace de noms.

## Suite

- [Créez votre première extension](/fr/extensions/quickstart/)
- [Cycle de vie et threads](/fr/extensions/lifecycle-and-threading/)
- [Compatibilité](/fr/extensions/compatibility/)
- [Fournisseurs et licences](/fr/extensions/providers-and-licensing/)

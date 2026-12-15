---
title: Cycle de vie et threads
description: Comment Theatron charge, active, recharge et arrête une extension, quel thread exécute votre code, et ce qui bloque une extension.
sidebar:
  order: 3
sourceHash: 40f5b5d7a9ab
---

Le code d'une extension s'exécute dans le processus Paper avec les mêmes droits que n'importe quel plugin. Theatron vérifie la structure, l'ABI, les cibles et les fournisseurs déclarés d'un JAR avant de le charger. Il ne limite pas ce que fait le code.

## Sur le serveur

1. **Chargement.** Theatron lit le JAR, vérifie le descripteur d'exécution et l'ABI, valide le manifeste, vérifie que la cible du serveur est listée et résout les plugins fournisseurs déclarés. Un JAR qui échoue est refusé avec une ligne dans la console.
2. **`register(entries)`.** Enregistrez un exécuteur pour chaque entrée déclarée par le blueprint, avec les mêmes identifiants et les mêmes familles, et rien de plus. N'y démarrez pas de tâches, n'y ajoutez pas d'écouteurs et n'y appelez pas d'autres plugins.
3. **`initialize(context)`.** Facultatif. Theatron l'appelle quand l'extension est activée, une fois que tous les plugins sont activés et que tous les fournisseurs déclarés sont résolus. Acquérez ici ce qui appartient à l'extension dans son ensemble : l'API d'un autre plugin, des écouteurs et des tâches planifiées.
4. **Exécution.** Les graphes s'exécutent et appellent vos exécuteurs.
5. **`shutdown(context)`.** Facultatif. Theatron l'appelle quand il désactive l'extension, par exemple à la désactivation du plugin, à sa suppression, à son remplacement lors d'un rechargement, à la désactivation d'un fournisseur, ou après un échec de `initialize`. Libérez tout ce que `initialize` a acquis, et tolérez une initialisation partielle.

`context.logger` écrit dans le journal de Theatron, avec l'identifiant de l'extension comme préfixe.

## Budget des hooks

`initialize` et `shutdown` s'exécutent sur le thread du serveur avec un budget de 5 secondes chacun. Theatron ne peut pas interrompre un hook. Il détecte un dépassement après le retour du hook, et jusque-là le thread du serveur est bloqué. Gardez les hooks courts. Faites les E/S via l'API asynchrone de l'autre plugin, ou dans une tâche que vous démarrez puis annulez.

Un `initialize` qui lève une exception ou dépasse le budget bloque l'extension avec `activation_failed`.

## Threads

- Les graphes s'exécutent sur le thread du serveur. Appelez les contrats de module, `context.contracts.require(...)`, sur ce thread. Ils refusent les autres threads.
- Déclarez les conditions et les valeurs comme `pure`. Elles ne doivent rien modifier et doivent répondre rapidement.
- Les actions et les comportements sont des fonctions `suspend`. Ne bloquez jamais le thread du serveur. Utilisez `context.awaitCompletion(future)` pour un `CompletionStage` et `context.pauseTicks(n)` pour les délais. Les deux reprennent sur le thread du serveur.
- Si un graphe est retiré pendant qu'une action attend, seule l'attente est annulée. Une opération qu'un autre plugin a déjà acceptée peut quand même se terminer.
- Un exécuteur d'événement s'abonne et renvoie un `AutoCloseable`. Theatron le ferme quand le graphe s'arrête.

## Rechargement

`/theatron extensions reload` réanalyse `plugins/Theatron/extensions/local/`. Il garde actives les extensions dont les JAR et les dépendances n'ont pas changé. Il désactive les extensions concernées dans l'ordre inverse des dépendances, charge les remplaçantes et relance les extensions bloquées. Chaque chargeur de classes remplacé a son propre état statique.

## États bloqués

`/theatron extensions` liste chaque extension comme `active` ou `blocked`, avec une raison.

| Raison                  | Signification                                                                     |
| ----------------------- | --------------------------------------------------------------------------------- |
| `provider_missing`      | Un plugin fournisseur déclaré n'est pas installé ou est désactivé.                |
| `provider_incompatible` | La version du fournisseur est hors de la plage déclarée, ou ne peut pas être lue. |
| `activation_failed`     | `initialize` a levé une exception ou a dépassé son budget.                        |

Une extension bloquée, et toute extension qui en dépend, ne se charge pas. Les autres continuent de fonctionner. Les graphes qui utilisent une extension bloquée sont ignorés et signalés. `/theatron extensions reload` relance une extension locale bloquée. Si un plugin fournisseur est désactivé en cours d'exécution, les graphes de l'extension s'arrêtent, son `shutdown` s'exécute, et elle apparaît comme `provider_missing`.

Les JAR qui échouent aux vérifications de chargement sont listés comme `refused` avec une raison, par exemple un identifiant en double ou un identifiant qui appartient à une extension officielle.

## Suite

- [Fournisseurs et licences](/fr/extensions/providers-and-licensing/) pour déclarer un plugin fournisseur et gérer un fournisseur absent.
- [Compatibilité](/fr/extensions/compatibility/) pour l'ABI et les cibles Paper qui doivent correspondre.
- [Dépannage](/fr/troubleshooting/#une-extension-ne-se-charge-pas) quand une extension ne se charge pas.

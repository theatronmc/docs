---
title: Panoramica delle estensioni
description: Cos'è un'estensione di Theatron, cosa può aggiungere a Flow e come si creano, si installano e si considerano affidabili le estensioni.
sidebar:
  order: 1
sourceHash: 150d686b8820
---

Un'estensione è una libreria Kotlin che aggiunge voci a Flow: eventi, condizioni, valori, azioni e comportamenti. Poi chi crea il mondo collega queste voci in Studio come qualsiasi nodo integrato.

Le estensioni possono anche collegare Flow ad altri plugin di Minecraft. Il [template di partenza](https://github.com/theatronmc/extension-template) include un esempio che chiama l'API di LuckPerms. Leggi [provider e licenze](/it/extensions/providers-and-licensing/) per dichiarare un plugin di questo tipo e controllarne i termini di licenza.

## Come si costruisce un'estensione

Un'estensione ha due classi:

- Il **blueprint** gira solo in fase di build. Descrive l'estensione: il suo id, la sua versione, i contratti dei moduli che usa e le sue voci con i loro campi e le loro porte. Gradle trasforma questa descrizione in `extension.json`.
- Il **runtime** viene caricato sul server. Registra un esecutore per ogni voce dichiarata dal blueprint.

L'SDK e il suo plugin Gradle sono sorgenti [Apache-2.0](https://github.com/theatronmc/extension-sdk/blob/main/LICENSE). Il gruppo Gradle è `com.apeyron.theatron` e l'ID del plugin è `com.apeyron.theatron.extension`.

## Build, installazione, ricarica

1. [Crea un JAR](/it/extensions/quickstart/) per il target Paper che usa il tuo server.
2. Copialo in `plugins/Theatron/extensions/local/`.
3. Esegui `/theatron extensions reload`.

Il loader lascia attive le estensioni invariate e sostituisce quelle modificate. Le estensioni first-party cambiano solo al riavvio del server.

## Affidabilità

Le estensioni locali non sono firmate e non sono isolate in una sandbox. Girano con i diritti di qualsiasi plugin Paper e possono usare l'API di Paper, altri plugin, il file system e la rete. Installa solo build che vengono da sorgenti di cui ti fidi.

Il namespace `theatron:` è riservato alle estensioni first-party. Scegli un namespace tutto tuo.

## Prossimi passi

- [Crea la tua prima estensione](/it/extensions/quickstart/)
- [Ciclo di vita e thread](/it/extensions/lifecycle-and-threading/)
- [Compatibilità](/it/extensions/compatibility/)
- [Provider e licenze](/it/extensions/providers-and-licensing/)

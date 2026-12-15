---
title: Compatibilità
description: Target Paper, ABI del runtime, versioni di Java e Kotlin e requisiti del server che un'estensione deve rispettare per essere caricata.
sidebar:
  order: 4
sourceHash: cd4f429c85fc
---

Un'estensione viene caricata solo se la sua build corrisponde al server. Questa pagina spiega cosa deve corrispondere.

## Target Paper

Un JAR è compilato per un solo target Paper. Il plugin Theatron supporta questi target:

| Target          | Minecraft | Java per la build |
| --------------- | --------- | ----------------- |
| `paper-1.21.4`  | 1.21.4    | 21                |
| `paper-1.21.6`  | 1.21.6    | 21                |
| `paper-1.21.7`  | 1.21.7    | 21                |
| `paper-1.21.8`  | 1.21.8    | 21                |
| `paper-1.21.10` | 1.21.10   | 21                |
| `paper-1.21.11` | 1.21.11   | 21                |
| `paper-26.1.2`  | 26.1.2    | 25                |
| `paper-26.2`    | 26.2      | 25                |
| `paper-26.3`    | 26.3      | 25                |

Questo elenco viene dai [target del plugin](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/apps/plugin/targets.json) di Core 99b5ae6. L'SDK con cui compili decide quali target esistono. Quando un target dichiarato non è supportato, la build fallisce e ti elenca quelli supportati.

`./gradlew build` impacchetta il primo target dell'elenco. Scegline un altro con `-Ptheatron.target=<target>`. Ogni target ottiene il suo JAR, il suo `.release.json` e il suo `.catalog.json` in `build/libs/`.

## ABI del runtime

Ogni release dell'SDK implementa una sola ABI del runtime. Theatron carica un'estensione solo se la sua ABI è esattamente quella dell'host. Non c'è un intervallo e non c'è compatibilità tra ABI diverse.

Se passi a un SDK con un'altra ABI senza portare il tuo codice, la build si ferma e te lo dice. Dopo il porting, aggiorna `theatronAbi`.

## Versioni nel template

Il template imposta ogni versione una sola volta, in `gradle.properties`.

| Proprietà         | Significato                                                                   |
| ----------------- | ----------------------------------------------------------------------------- |
| `theatronVersion` | La release di Theatron di cui le estensioni usano l'SDK e il plugin Gradle.   |
| `theatronAbi`     | L'ABI del runtime che quell'SDK implementa.                                   |
| `kotlinVersion`   | Il compilatore Kotlin. Deve essere uguale o più recente del Kotlin dell'host. |

Il wrapper di Gradle imposta la versione di Gradle, che corrisponde a quella di Core.

## Requisiti del server

Un'estensione gira solo quando i contratti dei moduli che nomina sono disponibili. Entrambi gli esempi del template nominano il contratto di Flow, `theatron:flow`. Quando il modulo Flow non è caricato, gli esempi vengono rifiutati con `dependency_unresolved`.

I trigger di regione in un flow richiedono il modulo Regions di Theatron, che richiede WorldGuard e WorldEdit. Il modulo Flow in sé no.

L'esempio LuckPerms ha bisogno anche di LuckPerms nell'intervallo dichiarato.

## Kotlin

L'host include una sola libreria standard di Kotlin. Il plugin Theatron compila il tuo codice alla versione del linguaggio e dell'API del Kotlin dell'host. Un compilatore più recente non può generare chiamate che la libreria dell'host non ha. Un compilatore più vecchio di quello dell'host fa fallire la build.

## Cosa contiene il JAR

Solo le tue classi, `extension.json` e `theatron-extension-runtime.json`. Non includere l'SDK, i contratti dei moduli, Gson, la libreria standard di Kotlin, l'API di Paper né l'API di un provider. Sono solo in compilazione perché li fornisce il server.

## Cosa fa fallire la build

`check`, e quindi `build`, esegue `checkTheatronCompatibility`. Fallisce quando:

- l'ABI dichiarata è diversa da quella dell'SDK;
- l'SDK non supporta un target dichiarato;
- il target selezionato non è tra i target dichiarati del modulo.

La build fallisce anche quando il descrittore del blueprint non si convalida, quando l'id dell'estensione non inizia con il `namespace` del modulo e quando il tuo Kotlin è più vecchio di quello dell'host.

## Prossimi passi

- [Crea la tua prima estensione](/it/extensions/quickstart/) per i passaggi di build e installazione.
- [Ciclo di vita e thread](/it/extensions/lifecycle-and-threading/) per ciò che blocca un'estensione sul server.
- [Provider e licenze](/it/extensions/providers-and-licensing/) per i plugin, come LuckPerms, che un'estensione chiama.

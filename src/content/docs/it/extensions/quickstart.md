---
title: Crea la tua prima estensione
description: Compila lo starter Kotlin in un JAR, installalo su un server Paper e controlla che Theatron lo carichi.
sidebar:
  order: 2
sourceHash: 21fffb305478
---

Il [template delle estensioni](https://github.com/theatronmc/extension-template) contiene due esempi indipendenti. Il modulo `basic` registra un evento di ingresso con un output giocatore tipizzato, e un'azione di saluto con un input di testo modificabile. Il modulo `luckperms` registra una condizione e un'azione che chiamano l'API di LuckPerms.

## Prima di iniziare

- JDK 21 per eseguire Gradle.
- Un server Paper con Theatron collegato. Vedi [collega Minecraft](/it/getting-started/link-minecraft/).
- La versione esatta di Paper del tuo server. Esegui `/version` nella console se non sei sicuro.

## Build

Scarica o clona il template. Nella cartella con `gradlew`, esegui:

```sh
./gradlew build -Ptheatron.target=paper-1.21.4
```

Sostituisci `paper-1.21.4` con il target del tuo server. Vedi [target Paper](/it/extensions/compatibility/#target-paper). Il wrapper scarica l'SDK di Theatron e il suo plugin Gradle dal repository Maven pubblico.

Ogni modulo scrive in `build/libs/` un JAR sottile, una busta di release e una voce di catalogo. Il target fa parte del nome di ogni file. La busta registra il target, i digest del manifest e degli artefatti, il namespace del publisher e la revisione del sorgente.

## Installa

1. Copia il JAR per il tuo target in `plugins/Theatron/extensions/local/`.
2. Esegui `/theatron extensions reload`.
3. Esegui `/theatron extensions <id>` con l'id dell'estensione per vederne lo stato.

L'esempio LuckPerms ha bisogno di LuckPerms nell'intervallo `5.4..<6`.

## Usala in Flow

Per il modulo `basic`, collega **When a player joins** a **Greet** e **Player name** a **Player name**. Imposta il testo del saluto, pubblica, poi rientra nel server. Il messaggio in chat contiene il tuo nome.

## Rendila tua

Rinomina l'esempio prima di pubblicare qualsiasi cosa.

| Elemento                | Dove cambiarlo                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------------- |
| Namespace del publisher | `namespace` nel file di build della radice, e il prefisso di ogni ID di estensione e di voce |
| Package Kotlin          | I file sorgente e le cartelle, e il nome della classe `blueprint` in ogni modulo             |
| Nomi degli artefatti    | `artifactName` nel file di build di ogni modulo                                              |
| Moduli                  | Le cartelle dei moduli e `include(...)` in `settings.gradle.kts`                             |

## Costruiscila con un assistente AI

Apri la cartella che contiene `gradlew` nel tuo assistente di programmazione e descrivi il comportamento che vuoi nella tua lingua. Il template include le [istruzioni per gli assistenti](https://github.com/theatronmc/extension-template/blob/main/AGENTS.md).

## Controlla ogni target

Elenca i target e compila ciascuno:

```sh
./gradlew -q printTheatronTargets | while IFS= read -r target; do
  ./gradlew build "-Ptheatron.target=$target" || exit
done
```

Poi verifica che il controllo di compatibilità intercetti una ABI non corrispondente. Questo comando deve fallire:

```sh
./gradlew checkTheatronCompatibility -PtheatronAbi=6
```

## Prossimo passo

Leggi [ciclo di vita e thread](/it/extensions/lifecycle-and-threading/) prima di aggiungere listener, lavoro pianificato o chiamate ad altri plugin.

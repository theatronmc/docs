---
title: Collega Paper
description: Collega un server Paper 1.21.4 locale e pubblica un messaggio di benvenuto.
verifiedAgainst: 99b5ae6
sidebar:
  order: 4
sourceHash: f00c811b0a23
---

Prima [crea un workspace](/it/self-hosting/install/). Installa JDK 21 e imposta `JAVA_HOME` e il tuo path in entrambi i terminali. Ferma l'editor con Ctrl+C. Dalla radice del repository esegui

```sh
bun run dev:packs
```

Lascialo in esecuzione. In un altro terminale, dalla stessa directory, compila il plugin e scarica i JAR fissati del server e dei provider.

```sh
bun run build:paper
bun run paper:fetch
```

Il passaggio di download usa curl e verifica i file. Per l'installazione manuale vedi l'[elenco dei file e i checksum](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#publish-to-a-local-paper-server).

Leggi l'[EULA di Minecraft](https://www.minecraft.net/eula). Se sei d'accordo, crea `.local/paper/eula.txt` con dentro `eula=true`. Esegui `bun run paper`. Questo server usa l'autenticazione offline. Chiunque sul tuo computer può entrare. Non inoltrare mai la sua porta.

1. In Studio scegli **Collega il mio server**, inserisci un nome e scegli **Crea e collega**. Esegui il comando di collegamento generato nella console di Paper. Tratta il token come privato.
2. Quando il server è online in Studio, scrivi `stop` nella console di Paper. Esegui `bun run paper:flow`, poi `bun run paper` nello stesso terminale. Questo carica le estensioni per l'esempio.
3. In **Studio → Flow**, crea la prima pagina. Aggiungi **Player arrives** e **Invia messaggio**. Collega **out** a **Esegui**, scrivi un saluto e salva la pagina.
4. Apri **Pubblica**, controlla le modifiche e scegli **Pubblica senza messaggio**. Aspetta che l'aggiornamento venga applicato.
5. Entra in `127.0.0.1:25579` con Minecraft Java 1.21.4 e accetta il pacchetto di risorse. Cerca il tuo saluto nella chat.

Vedi le [operazioni](/it/self-hosting/operations/) per fermare e riavviare questa configurazione.

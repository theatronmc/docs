---
title: Servizi locali
description: Controlla quali porte e quali processi servono alla Community preview.
verifiedAgainst: 99b5ae6
sidebar:
  order: 3
sourceHash: f0f0146feef1
---

Esegui i comandi dalla radice del repository Core. Avvia una sola copia dello spazio di lavoro di sviluppo alla volta.

| Servizio       | Porta locale | Comando di avvio    |
| -------------- | ------------ | ------------------- |
| Studio         | 3391         | `bun run dev`       |
| API            | 3390         | `bun run dev`       |
| PostgreSQL     | 54329        | `bun run dev`       |
| Redis          | 16379        | `bun run dev:packs` |
| Object storage | 19000        | `bun run dev:packs` |
| Paper          | 25579        | `bun run paper`     |

Il comando dei pacchetti avvia anche l'API e Studio. Ferma il processo dell'editor prima di passare a quello. Tieni insieme i volumi Docker e la directory privata `.local` del checkout. Chiunque si trovi sulla stessa macchina con l'URL di un pacchetto di risorse finito può recuperare quel pacchetto.

Vedi gli [script di sviluppo](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/scripts) per le definizioni dei servizi e le [operazioni](/it/self-hosting/operations/) per il riavvio e il recupero.

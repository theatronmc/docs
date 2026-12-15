---
title: Servizi locali
description: Scopri quale porta usa ogni servizio locale, quale comando lo avvia e cosa tenere privato quando esegui la Community preview sulla tua macchina.
verifiedAgainst: 99b5ae6
sidebar:
  order: 3
sourceHash: fcf218be1ab6
---

Esegui i comandi dalla radice del repository Core. Avvia una sola copia dello spazio di lavoro di sviluppo alla volta.

## Porte e comandi

| Servizio       | Porta locale | Comando di avvio    |
| -------------- | ------------ | ------------------- |
| Studio         | 3391         | `bun run dev`       |
| API            | 3390         | `bun run dev`       |
| PostgreSQL     | 54329        | `bun run dev`       |
| Redis          | 16379        | `bun run dev:packs` |
| Object storage | 19000        | `bun run dev:packs` |
| Paper          | 25579        | `bun run paper`     |

## Quale comando usare

- `bun run dev` avvia Studio, l'API e PostgreSQL. Usalo per una sessione solo editor.
- `bun run dev:packs` avvia anche l'API e Studio, più Redis e l'object storage. Ferma il processo dell'editor prima di passare a questo comando. Usalo quando [colleghi Paper](/it/self-hosting/linking-servers/).
- `bun run paper` avvia il server Paper locale. Eseguilo in un secondo terminale.

## Tieni privati i tuoi dati

Tieni insieme i volumi Docker e la directory privata `.local` del checkout. Chiunque si trovi sulla stessa macchina con l'URL di un pacchetto di risorse finito può recuperare quel pacchetto. Tieni i servizi di sviluppo sul loopback e non inoltrare mai la porta di Paper.

## Altri dettagli

Vedi gli [script di sviluppo](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/scripts) per le definizioni dei servizi e le [operazioni](/it/self-hosting/operations/) per il riavvio e il recupero.

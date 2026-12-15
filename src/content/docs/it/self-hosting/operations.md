---
title: Riavvia e recupera
description: Riapri la preview, reimposta la password del proprietario locale e controlla le dipendenze di Paper.
verifiedAgainst: 99b5ae6
sidebar:
  order: 5
sourceHash: 3f7b9bbd6efb
---

## Ferma e riavvia

Scrivi `stop` nella console di Paper e aspetta lo spegnimento. Premi Ctrl+C nel terminale in cui gira Studio. Esegui `bun run dev:stop` dalla radice del repository. Conserva i volumi e la directory `.local`.

Per una sessione solo editor usa `bun run dev`. Per un server collegato usa `bun run dev:packs` e avvia `bun run paper` in un secondo terminale. Ricompila il plugin dopo aver cambiato il suo codice. Esegui `bun run paper:flow` dopo aver ricompilato le estensioni di esempio. Se i byte di un'estensione cambiano, serve una nuova versione.

## Recupera il proprietario

Prova prima la password in `.local/owner`. Se te ne serve una nuova, ferma l'API e Studio. Dallo stesso checkout esegui `bun run owner:recover`. Questo elimina il blocco del proprietario locale e sostituisce il file della password. Riavvia Studio e accedi di nuovo.

Se l'operazione si interrompe, conserva `.local/owner.next` in privato prima di riprovare. Potrebbe contenere la nuova password. Segui la [procedura di recupero](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#recover-the-local-owner). Il recupero della password non può ripristinare un database perso.

## Controlla un download fallito

Riprova `bun run paper:fetch` dopo un'interruzione di rete. Se un file locale non supera la verifica, sposta da parte il file non corrispondente prima di riprovare. Lascia al loro posto i checksum.

## Prossimi passi

- [Servizi locali](/it/self-hosting/configuration/) elenca le porte e il comando che avvia ogni servizio.
- [Collega Paper](/it/self-hosting/linking-servers/) descrive la configurazione di un server locale collegato.
- [Risoluzione dei problemi](/it/troubleshooting/) tratta una modifica pubblicata che non compare.

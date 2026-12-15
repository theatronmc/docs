---
title: Community preview
description: Scegli se eseguire solo Studio o un mondo di prova Paper locale da giocare e scopri cosa preparare prima di configurare la Community preview.
verifiedAgainst: 99b5ae6
sidebar:
  order: 1
sourceHash: e32115515a94
---

La Community preview gira sulla tua macchina. Scegli la configurazione adatta a ciò che vuoi provare.

## Scegli una configurazione

| Configurazione            | Cosa ottieni                                                                                                                                                            | Guida                                                |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Solo editor               | Studio e l'API. Puoi esplorare l'editor e provare una modifica senza far girare Minecraft. Docker esegue i servizi di supporto locali.                                  | [Esegui Studio in locale](/it/self-hosting/install/) |
| Mondo di prova da giocare | Aggiunge un worker dei pacchetti, lo storage, il plugin e un server Paper 1.21.4 locale, così puoi vedere una modifica nel gioco. La prima build scarica le dipendenze. | [Collega Paper](/it/self-hosting/linking-servers/)   |

Bun e Node eseguono l'applicazione dal tuo checkout.

## Prima di iniziare

- macOS o Linux.
- Git, Bun 1.4.2 e Node.js 24.
- Un motore Docker in esecuzione con Compose v2 su un socket Unix locale.
- Per il mondo di prova da giocare servono anche JDK 21 e un client Minecraft Java 1.21.4.

## Tienilo in locale

Tieni i servizi di sviluppo sul loopback. Il server di esempio usa l'autenticazione offline, quindi non inoltrare mai la sua porta. Tieni privata la directory `.local`, perché contiene il materiale di firma del tuo workspace. Per i server pubblici, il [prodotto hosted](https://www.theatronmc.com/) ha una configurazione a parte.

## Quale revisione seguono queste pagine

Questi passaggi seguono [Core 99b5ae6](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6). Per una revisione diversa, usa la guida ai contributi del tuo checkout.

## Prossimi passi

- [Servizi locali](/it/self-hosting/configuration/) elenca le porte e il comando che avvia ogni servizio.
- [Riavvia e recupera](/it/self-hosting/operations/) spiega come fermare, riavviare e recuperare il proprietario locale.
- [Stato delle release](/it/project-status/) dice cosa include la preview e con quale licenza è distribuita.

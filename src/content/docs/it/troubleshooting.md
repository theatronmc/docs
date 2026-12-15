---
title: Risoluzione dei problemi
description: Risolvi un server che non va online e una modifica pubblicata che non compare in gioco.
sidebar:
  order: 1
sourceHash: 79cd58cddc96
---

## Il server non va online dopo il collegamento

Controlla queste cause una per una. Ognuna impedisce al plugin di raggiungere Theatron.

- **Il server usa Paper.** I server Spigot e vanilla non possono caricare il plugin. Controlla la tua versione con le [versioni Paper supportate](/it/extensions/compatibility/#target-paper).
- **Il plugin è nella cartella `plugins`**, e hai riavviato il server dopo averlo aggiunto.
- **Hai eseguito il comando** nella console, oppure in gioco da operatore.
- **Il comando è recente.** Un comando di collegamento vale 15 minuti. Seleziona **Nuovo comando** in Studio ed esegui quello nuovo.
- **Il server raggiunge internet.** Se il tuo server sta dietro un firewall, consenti le connessioni in uscita sulla porta 443 verso `engine.theatronmc.com`.

Se un server che prima era collegato risulta **Offline**, il plugin non risponde. Riavvia il server Minecraft. Studio si aggiorna da solo quando il plugin si ricollega.

## Una modifica pubblicata non compare

- **Controlla di aver pubblicato.** Una pagina salvata è una bozza. Vedi [bozze e pubblicazione](/it/concepts/drafts-and-publishing/).
- **Controlla lo stato.** Se **Pubblica** indica **Bloccata**, risolvi prima i problemi elencati. Se indica **Riavvio necessario**, riavvia il server Minecraft.
- **Controlla la consegna.** La cronologia mostra se una pubblicazione è in attesa, non riuscita o attiva. Da lì puoi riprovare una consegna non riuscita.
- **Controlla che il server sia online.** Un server offline riceve la modifica quando torna.
- **Controlla il pacchetto di risorse.** Una modifica con texture personalizzate richiede un pacchetto, e i giocatori devono accettarlo. Esci dal server, rientra e accetta il pacchetto.
- **Controlla il nodo.** Un nodo che il tuo server non sa ancora eseguire resta nella bozza e non si può pubblicare. Vedi [da dove arrivano i nodi](/it/concepts/flow/#da-dove-arrivano-i-nodi).

## Un'estensione non si carica

Vale se hai installato delle estensioni. Leggi gli [stati di blocco](/it/extensions/lifecycle-and-threading/#stati-di-blocco) per i motivi e le soluzioni.

## Ancora bloccato?

Chiedi nel [Discord di Theatron](https://discord.gg/theatronmc). Segnala un problema di sicurezza in privato, come descritto nella [policy di sicurezza](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/SECURITY.md).

Se fai girare Theatron sulla tua macchina, leggi le [operazioni](/it/self-hosting/operations/).

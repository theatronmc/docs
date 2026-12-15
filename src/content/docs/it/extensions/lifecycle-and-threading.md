---
title: Ciclo di vita e thread
description: Come Theatron carica, attiva, ricarica e ferma un'estensione, quale thread esegue il tuo codice e cosa blocca un'estensione.
sidebar:
  order: 3
sourceHash: 40f5b5d7a9ab
---

Il codice di un'estensione gira dentro il processo Paper con gli stessi diritti di qualsiasi plugin. Theatron controlla la struttura, l'ABI, i target e i provider dichiarati di un JAR prima di caricarlo. Non limita ciò che fa il codice.

## Sul server

1. **Caricamento.** Theatron legge il JAR, controlla il descrittore del runtime e l'ABI, convalida il manifest, verifica che il target del server sia nell'elenco e risolve i plugin provider dichiarati. Un JAR che fallisce viene rifiutato con una riga nella console.
2. **`register(entries)`.** Registra un esecutore per ogni voce dichiarata dal blueprint, con gli stessi id e le stesse famiglie, e nient'altro. Qui non avviare task, non aggiungere listener e non chiamare altri plugin.
3. **`initialize(context)`.** Facoltativo. Theatron lo chiama quando l'estensione viene attivata, dopo che ogni plugin si è abilitato e ogni provider dichiarato è stato risolto. Acquisisci qui ciò che appartiene all'estensione nel suo insieme: l'API di un altro plugin, i listener e i task pianificati.
4. **Esecuzione.** I grafi girano e chiamano i tuoi esecutori.
5. **`shutdown(context)`.** Facoltativo. Theatron lo chiama quando disattiva l'estensione, per esempio alla disabilitazione del plugin, alla rimozione, alla sostituzione durante una ricarica, alla disabilitazione di un provider o dopo un `initialize` fallito. Rilascia tutto ciò che `initialize` ha acquisito e tollera un'inizializzazione parziale.

`context.logger` scrive nel log sotto il logger di Theatron, con l'id dell'estensione come prefisso.

## Budget degli hook

`initialize` e `shutdown` girano sul thread del server con un budget di 5 secondi ciascuno. Theatron non può interrompere un hook. Rileva lo sforamento dopo che l'hook è tornato, e fino ad allora il thread del server resta bloccato. Tieni gli hook brevi. Fai l'I/O tramite l'API asincrona dell'altro plugin, oppure in un task che avvii e poi annulli.

Un `initialize` che lancia un'eccezione o sfora il budget blocca l'estensione come `activation_failed`.

## Thread

- I grafi girano sul thread del server. Chiama i contratti dei moduli, `context.contracts.require(...)`, su quel thread. Rifiutano gli altri thread.
- Dichiara condizioni e valori come `pure`. Non devono cambiare nulla e devono tornare in fretta.
- Azioni e comportamenti sono funzioni `suspend`. Non bloccare mai il thread del server. Usa `context.awaitCompletion(future)` per un `CompletionStage` e `context.pauseTicks(n)` per le pause. Entrambi riprendono sul thread del server.
- Se un grafo viene ritirato mentre un'azione è in attesa, viene annullata solo l'attesa. Un'operazione che un altro plugin ha già accettato può comunque finire.
- Un esecutore di eventi si iscrive e restituisce un `AutoCloseable`. Theatron lo chiude quando il grafo si ferma.

## Ricarica

`/theatron extensions reload` ripete la scansione di `plugins/Theatron/extensions/local/`. Mantiene attive le estensioni i cui JAR e le cui dipendenze non sono cambiati. Disattiva le estensioni interessate in ordine inverso di dipendenza, carica le sostitute e riprova quelle bloccate. Ogni class loader sostituito ha il suo stato statico.

## Stati di blocco

`/theatron extensions` elenca ogni estensione come `active` o `blocked` con un motivo.

| Motivo                  | Significato                                                                  |
| ----------------------- | ---------------------------------------------------------------------------- |
| `provider_missing`      | Un plugin provider dichiarato non è installato o è disabilitato.             |
| `provider_incompatible` | La versione del provider è fuori dall'intervallo dichiarato, o non si legge. |
| `activation_failed`     | `initialize` ha lanciato un'eccezione o ha sforato il budget.                |

Un'estensione bloccata, e ogni estensione che dipende da lei, non viene caricata. Le altre continuano a girare. I grafi che usano un'estensione bloccata vengono saltati e segnalati. `/theatron extensions reload` riprova un'estensione locale bloccata. Se un plugin provider viene disabilitato durante l'esecuzione, i grafi dell'estensione si fermano, il suo `shutdown` viene eseguito e l'estensione compare come `provider_missing`.

I JAR che non superano i controlli di caricamento sono elencati come `refused` con un motivo, per esempio un id duplicato o un id che appartiene a un'estensione first-party.

## Prossimi passi

- [Provider e licenze](/it/extensions/providers-and-licensing/) per dichiarare un plugin provider e gestire quello mancante.
- [Compatibilità](/it/extensions/compatibility/) per l'ABI e i target Paper che devono corrispondere.
- [Risoluzione dei problemi](/it/troubleshooting/#unestensione-non-si-carica) quando un'estensione non si carica.

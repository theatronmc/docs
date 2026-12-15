---
title: Provider e licenze
description: Chiama un altro plugin Paper da un'estensione, dichiaralo come provider, gestisci un provider mancante e rispetta i termini di licenza.
sidebar:
  order: 5
verifiedAgainst: 99b5ae6
sourceHash: ea5946d60207
---

Un provider è un altro plugin Paper la cui API viene chiamata direttamente da un'estensione. Il modulo `luckperms/` del template è un esempio. Nulla in Theatron dipende da LuckPerms.

## Dichiara un provider

Aggiungi due cose al `build.gradle.kts` del modulo:

```kotlin
dependencies {
    compileOnly("net.luckperms:api:5.4")
}

theatron {
    extension {
        paper {
            dependency("LuckPerms", "5.4..<6")
        }
    }
}
```

- `compileOnly` dà al compilatore l'API senza impacchettarla. Il plugin provider fornisce le sue classi sul server.
- `dependency(plugin, range)` nomina il plugin come lo conosce Paper, cioè il suo `name` in `plugin.yml` o `paper-plugin.yml` (confrontato ignorando maiuscole e minuscole), e le versioni che l'estensione accetta.

| Intervallo   | Accetta                    |
| ------------ | -------------------------- |
| (omesso)     | Qualsiasi versione.        |
| `5.4..`      | 5.4 o più recente.         |
| `5.4..<6`    | Da 5.4 fino a 6 escluso.   |
| `5.4..<=5.9` | Da 5.4 fino a 5.9 incluso. |

Le versioni sono numeri separati da punti con da uno a quattro componenti, e un componente mancante vale zero. Le dichiarazioni finiscono in `extension.json` come `providers`: al massimo 16, uno per plugin.

La tua estensione vede l'API dell'host e le classi dei plugin che dichiara e che sono stati risolti. Le classi degli altri plugin le sono invisibili, quindi dichiara ogni plugin che chiami.

## Provider mancanti o incompatibili

Theatron risolve i provider quando attiva l'estensione, dopo che ogni plugin si è abilitato:

- Un plugin mancante o disabilitato blocca l'estensione come `provider_missing`.
- Una versione fuori dall'intervallo, o che Theatron non riesce a leggere, la blocca come `provider_incompatible`.

Vengono bloccate solo le estensioni che dichiarano quel plugin. Il resto del server e le altre estensioni continuano a girare. I grafi che usano un'estensione bloccata vengono saltati e segnalati in Flow Check. Installa o aggiorna il plugin, poi esegui `/theatron extensions reload` per riprovare con le estensioni locali.

Scrivi `initialize` in modo che fallisca in modo evidente quando l'API non è utilizzabile, come fa `LuckPermsProvider.get()`, e non lasci voci che non fanno nulla in silenzio.

## Cosa fanno gli esempi a un server

| Voce                   | Effetto sul server                                                                                                                                                |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Player joins (example) | Ascolta gli ingressi dei giocatori. Non cambia nulla.                                                                                                             |
| Greet the player       | Invia un messaggio in chat al giocatore.                                                                                                                          |
| Player is in group     | Legge l'appartenenza a un gruppo di LuckPerms. Non cambia nulla.                                                                                                  |
| Add player to group    | Aggiunge il giocatore a un gruppo di LuckPerms. Un gruppo può avere qualsiasi permesso, anche amministrativo, quindi un grafo che usa questo nodo può concederli. |

Tieni una tabella come questa nel README della tua estensione, così chi gestisce il server sa cosa installa.

## Non includere mai jar di terze parti

Tieni ogni API dei provider `compileOnly`. Includere l'API di un altro plugin nel tuo jar carica una seconda copia delle sue classi, si rompe in esecuzione quando le versioni sono diverse e può violare la licenza dell'API. Le regole sui jar di Theatron rifiutano anche le classi duplicate di SDK, Kotlin e Gson.

## Licenze

- Il template ha licenza MIT, e la tua estensione può usare la licenza che scegli.
- L'API di LuckPerms (`net.luckperms:api`) ha licenza MIT. Compilare contro di essa non mette il suo codice nel tuo jar.
- Controlla la licenza di qualsiasi API di un plugin prima di dipenderne. Alcune limitano come si può usare o ridistribuire. `compileOnly` evita di ridistribuirla, ma i termini d'uso valgono comunque per la tua estensione.

## Vedi anche

- [Ciclo di vita e thread](/it/extensions/lifecycle-and-threading/)
- [Compatibilità](/it/extensions/compatibility/)

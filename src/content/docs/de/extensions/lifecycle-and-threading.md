---
title: Lebenszyklus und Threading
description: Wie Theatron eine Erweiterung lädt, aktiviert, neu lädt und stoppt, welcher Thread deinen Code ausführt und was eine Erweiterung blockiert.
sidebar:
  order: 3
sourceHash: 40f5b5d7a9ab
---

Erweiterungscode läuft im Paper-Prozess mit denselben Rechten wie jedes Plugin. Theatron prüft vor dem Laden Struktur, ABI, Targets und deklarierte Provider eines JARs. Es begrenzt nicht, was der Code tut.

## Auf dem Server

1. **Laden.** Theatron liest das JAR, prüft den Runtime-Deskriptor und die ABI, validiert das Manifest, prüft, dass das Server-Target aufgeführt ist, und löst die deklarierten Provider-Plugins auf. Ein JAR, das durchfällt, wird mit einer Konsolenzeile abgelehnt.
2. **`register(entries)`.** Registriere für jeden Eintrag, den das Blueprint deklariert hat, einen Executor, mit denselben IDs und Familien, und nichts darüber hinaus. Starte hier keine Aufgaben, füge keine Listener hinzu und rufe keine anderen Plugins auf.
3. **`initialize(context)`.** Optional. Theatron ruft es auf, wenn die Erweiterung aktiviert wird, nachdem alle Plugins aktiviert und alle deklarierten Provider aufgelöst sind. Hole hier, was zur Erweiterung als Ganzes gehört: die API eines anderen Plugins, Listener und geplante Aufgaben.
4. **Ausführen.** Graphen laufen und rufen deine Executors auf.
5. **`shutdown(context)`.** Optional. Theatron ruft es auf, wenn es die Erweiterung deaktiviert, zum Beispiel beim Deaktivieren des Plugins, beim Entfernen, beim Ersetzen durch ein Neuladen, beim Deaktivieren eines Providers oder bei einem fehlgeschlagenen `initialize`. Gib alles frei, was `initialize` geholt hat, und komm mit einer teilweisen Initialisierung klar.

`context.logger` schreibt unter dem Theatron-Logger, mit der Erweiterungs-ID als Präfix.

## Hook-Budget

`initialize` und `shutdown` laufen auf dem Server-Thread mit einem Budget von jeweils 5 Sekunden. Theatron kann einen Hook nicht unterbrechen. Es erkennt eine Überschreitung erst, nachdem der Hook zurückgekehrt ist, und bis dahin ist der Server-Thread blockiert. Halte Hooks kurz. Mache I/O über die asynchrone API des anderen Plugins oder in einer Aufgabe, die du startest und später abbrichst.

Ein `initialize`, das eine Ausnahme wirft oder das Budget überschreitet, blockiert die Erweiterung als `activation_failed`.

## Threads

- Graphen laufen auf dem Server-Thread. Rufe Modulverträge, `context.contracts.require(...)`, auf diesem Thread auf. Andere Threads werden abgelehnt.
- Deklariere Bedingungen und Werte als `pure`. Sie dürfen nichts verändern und sollten schnell zurückkehren.
- Aktionen und Verhalten sind `suspend`-Funktionen. Blockiere nie den Server-Thread. Nutze `context.awaitCompletion(future)` für eine `CompletionStage` und `context.pauseTicks(n)` für Verzögerungen. Beide setzen auf dem Server-Thread fort.
- Wird ein Graph stillgelegt, während eine Aktion wartet, wird nur das Warten abgebrochen. Ein Vorgang, den ein anderes Plugin schon angenommen hat, kann trotzdem noch abschließen.
- Ein Event-Executor abonniert und gibt ein `AutoCloseable` zurück. Theatron schließt es, wenn der Graph stoppt.

## Neu laden

`/theatron extensions reload` durchsucht `plugins/Theatron/extensions/local/` erneut. Es lässt aktive Erweiterungen aktiv, deren JARs und Abhängigkeiten unverändert sind. Es deaktiviert die betroffenen Erweiterungen in umgekehrter Reihenfolge ihrer Abhängigkeiten, lädt die Ersatzversionen und versucht blockierte Erweiterungen erneut. Jeder ersetzte Class Loader hat seinen eigenen statischen Zustand.

## Blockierte Zustände

`/theatron extensions` listet jede Erweiterung als `active` oder `blocked` mit einem Grund auf.

| Grund                   | Bedeutung                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `provider_missing`      | Ein deklariertes Provider-Plugin ist nicht installiert oder deaktiviert.              |
| `provider_incompatible` | Die Provider-Version liegt außerhalb des deklarierten Bereichs oder ist nicht lesbar. |
| `activation_failed`     | `initialize` hat eine Ausnahme geworfen oder sein Budget überschritten.               |

Eine blockierte Erweiterung und jede Erweiterung, die von ihr abhängt, wird nicht geladen. Die anderen laufen weiter. Graphen, die eine blockierte Erweiterung nutzen, werden übersprungen und gemeldet. `/theatron extensions reload` versucht eine blockierte lokale Erweiterung erneut. Wird ein Provider-Plugin zur Laufzeit deaktiviert, stoppen die Graphen der Erweiterung, ihr `shutdown` läuft, und sie erscheint als `provider_missing`.

JARs, die die Ladeprüfungen nicht bestehen, werden als `refused` mit einem Grund aufgelistet, etwa einer doppelten ID oder einer ID, die zu einer Erweiterung von Theatron selbst gehört.

## Weiter

- [Provider und Lizenzen](/de/extensions/providers-and-licensing/), um ein Provider-Plugin zu deklarieren und mit einem fehlenden umzugehen.
- [Kompatibilität](/de/extensions/compatibility/) für die ABI und die Paper-Targets, die übereinstimmen müssen.
- [Fehlerbehebung](/de/troubleshooting/#eine-erweiterung-wird-nicht-geladen), wenn eine Erweiterung nicht geladen wird.

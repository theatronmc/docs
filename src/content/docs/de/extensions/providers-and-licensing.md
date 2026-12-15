---
title: Provider und Lizenzen
description: Rufe ein anderes Paper-Plugin aus einer Erweiterung auf, deklariere es als Provider, gehe mit einem fehlenden um und beachte Lizenzbedingungen.
sidebar:
  order: 5
verifiedAgainst: 99b5ae6
sourceHash: ea5946d60207
---

Ein Provider ist ein anderes Paper-Plugin, dessen API eine Erweiterung direkt aufruft. Das Modul `luckperms/` der Vorlage ist ein Beispiel. Nichts in Theatron hängt von LuckPerms ab.

## Einen Provider deklarieren

Füge der `build.gradle.kts` des Moduls zwei Dinge hinzu:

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

- `compileOnly` gibt dem Compiler die API, ohne sie zu verpacken. Das Provider-Plugin liefert seine Klassen auf dem Server.
- `dependency(plugin, range)` nennt das Plugin so, wie Paper es kennt, also seinen `name` in `plugin.yml` oder `paper-plugin.yml` (ohne Beachtung der Groß- und Kleinschreibung verglichen), und die Versionen, die die Erweiterung akzeptiert.

| Bereich       | Akzeptiert                  |
| ------------- | --------------------------- |
| (weggelassen) | Jede Version.               |
| `5.4..`       | 5.4 oder neuer.             |
| `5.4..<6`     | 5.4 bis ausschließlich 6.   |
| `5.4..<=5.9`  | 5.4 bis einschließlich 5.9. |

Versionen sind Zahlen mit Punkten und ein bis vier Komponenten, wobei eine fehlende Komponente als null zählt. Deklarationen landen in `extension.json` als `providers`: höchstens 16, eine pro Plugin.

Deine Erweiterung sieht die Host-API und die Klassen der Plugins, die sie deklariert und die aufgelöst wurden. Klassen anderer Plugins sind für sie unsichtbar. Deklariere also jedes Plugin, das du aufrufst.

## Fehlende oder inkompatible Provider

Theatron löst Provider auf, wenn es die Erweiterung aktiviert, nachdem alle Plugins aktiviert sind:

- Ein Plugin, das fehlt oder deaktiviert ist, blockiert die Erweiterung als `provider_missing`.
- Eine Version außerhalb des Bereichs oder eine, die Theatron nicht lesen kann, blockiert sie als `provider_incompatible`.

Blockiert werden nur die Erweiterungen, die das Plugin deklarieren. Der Rest des Servers und die anderen Erweiterungen laufen weiter. Graphen, die eine blockierte Erweiterung nutzen, werden übersprungen und im Flow Check gemeldet. Installiere oder aktualisiere das Plugin und führe bei lokalen Erweiterungen `/theatron extensions reload` aus, um es erneut zu versuchen.

Schreibe `initialize` so, dass es laut fehlschlägt, wenn die API nicht nutzbar ist, wie es `LuckPermsProvider.get()` tut, und keine Einträge hinterlässt, die stillschweigend nichts tun.

## Was die Beispiele auf einem Server bewirken

| Eintrag                | Wirkung auf den Server                                                                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Player joins (example) | Lauscht auf Spielerbeitritte. Ändert nichts.                                                                                                                       |
| Greet the player       | Sendet dem Spieler eine Chatnachricht.                                                                                                                             |
| Player is in group     | Liest die Gruppenmitgliedschaft in LuckPerms. Ändert nichts.                                                                                                       |
| Add player to group    | Fügt den Spieler einer LuckPerms-Gruppe hinzu. Eine Gruppe kann jede Berechtigung tragen, auch administrative, also kann ein Graph mit diesem Knoten sie vergeben. |

Führe in der README deiner eigenen Erweiterung eine solche Tabelle, damit Betreiber wissen, was sie installieren.

## Bündle nie fremde JARs

Halte jede Provider-API `compileOnly`. Wenn du die API eines anderen Plugins in dein JAR bündelst, wird eine zweite Kopie ihrer Klassen geladen, es bricht zur Laufzeit bei abweichenden Versionen und kann die Lizenz der API verletzen. Die JAR-Regeln von Theatron lehnen außerdem doppelte SDK-, Kotlin- und Gson-Klassen ab.

## Lizenzen

- Die Vorlage steht unter der MIT-Lizenz, und deine Erweiterung kann jede Lizenz nutzen, die du wählst.
- Die LuckPerms-API (`net.luckperms:api`) steht unter der MIT-Lizenz. Gegen sie zu kompilieren legt ihren Code nicht in dein JAR.
- Prüfe die Lizenz jeder Plugin-API, bevor du von ihr abhängst. Manche schränken ein, wie sie genutzt oder weitergegeben werden darf. `compileOnly` vermeidet die Weitergabe, aber die Nutzungsbedingungen gelten weiterhin für deine Erweiterung.

## Siehe auch

- [Lebenszyklus und Threading](/de/extensions/lifecycle-and-threading/)
- [Kompatibilität](/de/extensions/compatibility/)

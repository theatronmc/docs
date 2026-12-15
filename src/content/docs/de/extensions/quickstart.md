---
title: Baue deine erste Erweiterung
description: Baue die Kotlin-Vorlage zu einem JAR, installiere es auf einem Paper-Server und prüfe, ob Theatron es lädt.
sidebar:
  order: 2
sourceHash: 21fffb305478
---

Die [Erweiterungsvorlage](https://github.com/theatronmc/extension-template) enthält zwei unabhängige Beispiele. Das Modul `basic` registriert ein Beitrittsereignis mit einer typisierten Spieler-Ausgabe und eine Begrüßungsaktion mit einer bearbeitbaren Texteingabe. Das Modul `luckperms` registriert eine Bedingung und eine Aktion, die die LuckPerms-API aufrufen.

## Bevor du anfängst

- JDK 21, um Gradle auszuführen.
- Ein Paper-Server mit verbundenem Theatron. Siehe [Minecraft verbinden](/de/getting-started/link-minecraft/).
- Die genaue Paper-Version deines Servers. Führe `/version` in der Konsole aus, wenn du nicht sicher bist.

## Bauen

Lade die Vorlage herunter oder klone sie. Führe im Ordner mit `gradlew` aus:

```sh
./gradlew build -Ptheatron.target=paper-1.21.4
```

Ersetze `paper-1.21.4` durch das Target für deinen Server. Siehe [Paper-Targets](/de/extensions/compatibility/#paper-targets). Der Wrapper lädt das Theatron-SDK und sein Gradle-Plugin aus dem öffentlichen Maven-Repository.

Jedes Modul schreibt ein schlankes JAR, einen Release-Umschlag und einen Katalogeintrag nach `build/libs/`. Das Target ist Teil jedes Dateinamens. Der Umschlag hält das Target, die Digests von Manifest und Artefakt, den Namensraum des Publishers und die Quellrevision fest.

## Installieren

1. Kopiere das JAR für dein Target nach `plugins/Theatron/extensions/local/`.
2. Führe `/theatron extensions reload` aus.
3. Führe `/theatron extensions <id>` mit der ID der Erweiterung aus, um ihren Zustand zu sehen.

Das LuckPerms-Beispiel braucht LuckPerms im Bereich `5.4..<6`.

## In Flow nutzen

Verdrahte für das Modul `basic` **When a player joins** mit **Greet** und **Player name** mit **Player name**. Lege den Begrüßungstext fest, veröffentliche und tritt dem Server erneut bei. Die Chatnachricht enthält deinen Namen.

## Mach es zu deinem

Benenne das Beispiel um, bevor du etwas veröffentlichst.

| Teil                      | Wo du es änderst                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------- |
| Namensraum des Publishers | `namespace` in der Root-Build-Datei und das Präfix jeder Erweiterungs- und Eintrags-ID |
| Kotlin-Paket              | Quelldateien und Verzeichnisse sowie der Klassenname `blueprint` in jedem Modul        |
| Artefaktnamen             | `artifactName` in der Build-Datei jedes Moduls                                         |
| Module                    | Modulverzeichnisse und `include(...)` in `settings.gradle.kts`                         |

## Mit einem KI-Assistenten bauen

Öffne den Ordner mit `gradlew` in deinem Coding-Assistenten und beschreibe das gewünschte Verhalten in deiner eigenen Sprache. Die Vorlage enthält [Anweisungen für Assistenten](https://github.com/theatronmc/extension-template/blob/main/AGENTS.md).

## Jedes Target prüfen

Liste die Targets auf und baue jedes einzelne:

```sh
./gradlew -q printTheatronTargets | while IFS= read -r target; do
  ./gradlew build "-Ptheatron.target=$target" || exit
done
```

Bestätige dann, dass die Kompatibilitätsprüfung eine ABI-Abweichung erkennt. Dieser Befehl muss fehlschlagen:

```sh
./gradlew checkTheatronCompatibility -PtheatronAbi=6
```

## Weiter

Lies [Lebenszyklus und Threading](/de/extensions/lifecycle-and-threading/), bevor du Listener, geplante Aufgaben oder Aufrufe an andere Plugins hinzufügst.

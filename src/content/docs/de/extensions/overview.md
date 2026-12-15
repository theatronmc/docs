---
title: Übersicht über Erweiterungen
description: Was eine Theatron-Erweiterung ist, was sie zu Flow hinzufügen kann und wie Erweiterungen gebaut, installiert und als vertrauenswürdig eingestuft werden.
sidebar:
  order: 1
sourceHash: 150d686b8820
---

Eine Erweiterung ist eine Kotlin-Bibliothek, die Flow Einträge hinzufügt: Ereignisse, Bedingungen, Werte, Aktionen und Verhalten. Creator verdrahten diese Einträge dann in Studio wie jeden eingebauten Knoten.

Erweiterungen können Flow auch mit anderen Minecraft-Plugins verbinden. Die [Starter-Vorlage](https://github.com/theatronmc/extension-template) enthält ein Beispiel, das die LuckPerms-API aufruft. Lies [Provider und Lizenzen](/de/extensions/providers-and-licensing/), um ein solches Plugin zu deklarieren und die Lizenzbedingungen zu prüfen.

## So wird eine Erweiterung gebaut

Eine Erweiterung besteht aus zwei Klassen:

- Das **Blueprint** läuft nur beim Build. Es beschreibt die Erweiterung: ihre ID, ihre Version, die Modulverträge, die sie nutzt, und ihre Einträge mit Feldern und Ports. Gradle macht aus dieser Beschreibung `extension.json`.
- Die **Runtime** wird auf dem Server geladen. Sie registriert für jeden Eintrag, den das Blueprint deklariert hat, einen Executor.

Das SDK und sein Gradle-Plugin sind Quellen unter [Apache-2.0](https://github.com/theatronmc/extension-sdk/blob/main/LICENSE). Die Gradle-Gruppe ist `com.apeyron.theatron` und die Plugin-ID ist `com.apeyron.theatron.extension`.

## Bauen, installieren, neu laden

1. [Baue ein JAR](/de/extensions/quickstart/) für das Paper-Target, das dein Server nutzt.
2. Kopiere es nach `plugins/Theatron/extensions/local/`.
3. Führe `/theatron extensions reload` aus.

Der Loader lässt unveränderte Erweiterungen aktiv und ersetzt die geänderten. Erweiterungen von Theatron selbst ändern sich nur bei einem Neustart des Servers.

## Vertrauen

Lokale Erweiterungen sind nicht signiert und laufen nicht in einer Sandbox. Sie laufen mit den Rechten eines beliebigen Paper-Plugins und können die Paper-API, andere Plugins, das Dateisystem und das Netzwerk nutzen. Installiere nur Builds aus Quellen, denen du vertraust.

Der Namensraum `theatron:` ist für Erweiterungen von Theatron selbst reserviert. Wähle einen eigenen Namensraum.

## Weiter

- [Baue deine erste Erweiterung](/de/extensions/quickstart/)
- [Lebenszyklus und Threading](/de/extensions/lifecycle-and-threading/)
- [Kompatibilität](/de/extensions/compatibility/)
- [Provider und Lizenzen](/de/extensions/providers-and-licensing/)

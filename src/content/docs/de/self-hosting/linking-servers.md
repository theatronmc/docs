---
title: Paper verbinden
description: Verbinde einen lokalen Paper-1.21.4-Server mit Studio, veröffentliche einen Flow mit einer Willkommensnachricht und sieh sie im Chat, wenn du beitrittst.
verifiedAgainst: 99b5ae6
sidebar:
  order: 4
sourceHash: c461d6be82ed
---

Diese Anleitung verbindet einen lokalen Paper-1.21.4-Server mit deinem Arbeitsbereich und veröffentlicht eine Willkommensnachricht darauf. Die Seite [Community preview](/de/self-hosting/overview/) vergleicht die Setups.

## Bevor du anfängst

- [Erstelle einen Arbeitsbereich](/de/self-hosting/install/).
- Installiere JDK 21 und setze `JAVA_HOME` und deinen Pfad in beiden Terminals.
- Stoppe den Editor mit Strg+C.

## Die Dienste starten

Führe im Hauptverzeichnis des Checkouts aus

```sh
bun run dev:packs
```

Lass das laufen.

## Das Plugin bauen und Paper holen

Baue in einem anderen Terminal, im selben Verzeichnis, das Plugin und hole die festgelegten Server- und Provider-JARs.

```sh
bun run build:paper
bun run paper:fetch
```

Der Fetch-Schritt nutzt curl und verifiziert die Dateien. Für die manuelle Installation siehe die [Dateiliste und Prüfsummen](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#publish-to-a-local-paper-server). Schlägt ein Download fehl, siehe [Einen fehlgeschlagenen Download prüfen](/de/self-hosting/operations/#einen-fehlgeschlagenen-download-prüfen).

## Die EULA akzeptieren und Paper starten

Lies die [Minecraft-EULA](https://www.minecraft.net/eula). Wenn du zustimmst, erstelle `.local/paper/eula.txt` mit dem Inhalt `eula=true`. Führe `bun run paper` aus. Dieser Server nutzt Offline-Authentifizierung. Jeder auf deinem Computer kann beitreten. Leite seinen Port niemals weiter.

## Verbinden und veröffentlichen

1. Wähle in Studio **Connect my server**, gib einen Namen ein und wähle **Create and connect**. Führe den erzeugten Link-Befehl in der Paper-Konsole aus. Behandle das Token als privat.
2. Sobald der Server in Studio online ist, tippe `stop` in die Paper-Konsole. Führe `bun run paper:flow` aus, dann `bun run paper` im selben Terminal. Das lädt die Erweiterungen für das Beispiel.
3. Erstelle in **Studio → Flow** die erste Seite. Füge **Player arrives** und **Send message** hinzu. Verbinde **out** mit **Run**, gib eine Begrüßung ein und speichere die Seite.
4. Öffne **Publish**, prüfe die Änderungen und wähle **Publish without a message**. Warte, bis das Update übernommen ist.

## Dem Server beitreten

Tritt `127.0.0.1:25579` mit Minecraft Java 1.21.4 bei und akzeptiere das Ressourcenpaket. Suche deine Begrüßung im Chat.

## Stoppen und neu starten

Siehe [Betrieb](/de/self-hosting/operations/), um dieses Setup zu stoppen und neu zu starten.

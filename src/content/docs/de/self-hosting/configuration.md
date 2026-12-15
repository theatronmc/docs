---
title: Lokale Dienste
description: Welchen Port jeder lokale Dienst nutzt, welcher Befehl ihn startet und was beim Betrieb der Community preview auf deinem Rechner privat bleibt.
verifiedAgainst: 99b5ae6
sidebar:
  order: 3
sourceHash: fcf218be1ab6
---

Führe die Befehle im Hauptverzeichnis von Core aus. Starte immer nur eine Kopie des Entwicklungsarbeitsbereichs.

## Ports und Befehle

| Dienst         | Lokaler Port | Startbefehl         |
| -------------- | ------------ | ------------------- |
| Studio         | 3391         | `bun run dev`       |
| API            | 3390         | `bun run dev`       |
| PostgreSQL     | 54329        | `bun run dev`       |
| Redis          | 16379        | `bun run dev:packs` |
| Objektspeicher | 19000        | `bun run dev:packs` |
| Paper          | 25579        | `bun run paper`     |

## Welchen Befehl du nutzt

- `bun run dev` startet Studio, die API und PostgreSQL. Nutze ihn für eine Sitzung nur mit dem Editor.
- `bun run dev:packs` startet auch die API und Studio, dazu Redis und den Objektspeicher. Stoppe den Editor-Prozess, bevor du zu ihm wechselst. Nutze ihn, wenn du [Paper verbindest](/de/self-hosting/linking-servers/).
- `bun run paper` startet den lokalen Paper-Server. Führe ihn in einem zweiten Terminal aus.

## Deine Daten privat halten

Halte die Docker-Volumes und das private `.local`-Verzeichnis des Checkouts zusammen. Jeder auf demselben Rechner, der die URL eines fertigen Ressourcenpakets kennt, kann dieses Paket abrufen. Halte die Entwicklungsdienste auf dem Loopback und leite den Paper-Port niemals weiter.

## Mehr Details

Siehe die [Entwicklungsskripte](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/scripts) für die Dienstdefinitionen und [Betrieb](/de/self-hosting/operations/) für Neustart und Wiederherstellung.

---
title: Lokale Dienste
description: Prüfe, welche Ports und Prozesse die Community preview braucht.
verifiedAgainst: 99b5ae6
sidebar:
  order: 3
sourceHash: f0f0146feef1
---

Führe die Befehle im Hauptverzeichnis von Core aus. Starte immer nur eine Kopie des Entwicklungsarbeitsbereichs.

| Dienst         | Lokaler Port | Startbefehl         |
| -------------- | ------------ | ------------------- |
| Studio         | 3391         | `bun run dev`       |
| API            | 3390         | `bun run dev`       |
| PostgreSQL     | 54329        | `bun run dev`       |
| Redis          | 16379        | `bun run dev:packs` |
| Objektspeicher | 19000        | `bun run dev:packs` |
| Paper          | 25579        | `bun run paper`     |

Der Packs-Befehl startet auch die API und Studio. Stoppe den Editor-Prozess, bevor du zu ihm wechselst. Halte die Docker-Volumes und das private `.local`-Verzeichnis des Checkouts zusammen. Jeder auf demselben Rechner, der die URL eines fertigen Ressourcenpakets kennt, kann dieses Paket abrufen.

Siehe die [Entwicklungsskripte](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/scripts) für die Dienstdefinitionen und [Betrieb](/de/self-hosting/operations/) für Neustart und Wiederherstellung.

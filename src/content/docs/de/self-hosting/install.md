---
title: Studio lokal ausführen
description: Installiere die Voraussetzungen, starte Editor und API der Community preview aus dem Core-Repository und melde dich in deinem lokalen Studio an.
verifiedAgainst: 99b5ae6
sidebar:
  order: 2
sourceHash: c6665c16fd78
---

Diese Anleitung startet den Editor und die API der Community preview auf deinem eigenen Rechner. Du brauchst dafür keinen Minecraft-Server.

## Bevor du anfängst

Nutze macOS oder Linux mit:

- Git
- Bun 1.4.2
- Node.js 24
- Einer laufenden Docker-Engine mit Compose v2 auf einem lokalen Unix-Socket

## Den Arbeitsbereich starten

Klone das Repository, wechsle zu der Revision, gegen die diese Anleitung geprüft wurde, und starte den Arbeitsbereich.

```sh
git clone https://github.com/theatronmc/theatron.git
cd theatron
git switch --detach 99b5ae65097aba4954cd39a77c42dcb2ef2b05f6
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Der Befehl `bun run dev` startet Studio, die API und PostgreSQL. Ihre Ports findest du unter [Lokale Dienste](/de/self-hosting/configuration/).

## Anmelden

Öffne [Studio](http://127.0.0.1:3391/login). Melde dich als `owner@example.test` an, mit dem Passwort aus `.local/owner`. Halte diesen Ordner privat. Er enthält auch Signaturmaterial für deinen Arbeitsbereich. Nutze nur Beispieldaten.

Wenn du das Passwort verlierst, folge [Den Owner wiederherstellen](/de/self-hosting/operations/#den-owner-wiederherstellen).

## Stoppen und wieder öffnen

Drücke Strg+C, um die API und Studio zu stoppen. Führe `bun run dev:stop` aus, um die lokalen Dienste zu stoppen. Im selben Checkout öffnet `bun run dev` deinen Arbeitsbereich wieder.

## Weiter

[Verbinde einen lokalen Paper-Server](/de/self-hosting/linking-servers/) oder [prüfe die Ports](/de/self-hosting/configuration/).

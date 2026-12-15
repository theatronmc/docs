---
title: Studio lokal ausführen
description: Starte den Community-Editor und melde dich bei einem lokalen Arbeitsbereich an.
verifiedAgainst: 99b5ae6
sidebar:
  order: 2
sourceHash: e506a928c4b9
---

Nutze macOS oder Linux mit Git, Bun 1.4.2, Node.js 24 und einer laufenden Docker-Engine mit Compose v2 auf einem lokalen Unix-Socket.

```sh
git clone https://github.com/theatronmc/theatron.git
cd theatron
git switch --detach 99b5ae65097aba4954cd39a77c42dcb2ef2b05f6
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Öffne [Studio](http://127.0.0.1:3391/login). Melde dich als `owner@example.test` an, mit dem Passwort aus `.local/owner`. Halte diesen Ordner privat. Er enthält auch Signaturmaterial für deinen Arbeitsbereich.

Drücke Strg+C, um die API und Studio zu stoppen. Führe `bun run dev:stop` aus, um die lokalen Dienste zu stoppen. Im selben Checkout öffnet `bun run dev` deinen Arbeitsbereich wieder.

Als Nächstes [verbinde einen lokalen Paper-Server](/de/self-hosting/linking-servers/) oder [prüfe die Ports](/de/self-hosting/configuration/).

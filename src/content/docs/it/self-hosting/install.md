---
title: Esegui Studio in locale
description: Installa i requisiti, avvia l'editor e l'API della Community preview dal repository Core e accedi al tuo workspace Studio locale.
verifiedAgainst: 99b5ae6
sidebar:
  order: 2
sourceHash: c6665c16fd78
---

Questa guida avvia l'editor e l'API della Community preview sulla tua macchina. Non ti serve un server Minecraft.

## Prima di iniziare

Usa macOS o Linux con:

- Git
- Bun 1.4.2
- Node.js 24
- Un motore Docker in esecuzione con Compose v2 su un socket Unix locale

## Avvia il workspace

Clona il repository, passa alla revisione con cui è stata verificata questa guida e avvia il workspace.

```sh
git clone https://github.com/theatronmc/theatron.git
cd theatron
git switch --detach 99b5ae65097aba4954cd39a77c42dcb2ef2b05f6
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Il comando `bun run dev` avvia Studio, l'API e PostgreSQL. Vedi i [servizi locali](/it/self-hosting/configuration/) per le loro porte.

## Accedi

Apri [Studio](http://127.0.0.1:3391/login). Accedi come `owner@example.test` con la password in `.local/owner`. Tieni privata quella cartella. Contiene anche il materiale di firma del tuo workspace. Usa solo dati di esempio.

Se perdi la password, segui [Recupera il proprietario](/it/self-hosting/operations/#recupera-il-proprietario).

## Ferma e riapri

Premi Ctrl+C per fermare l'API e Studio. Esegui `bun run dev:stop` per fermare i servizi locali. Dallo stesso checkout, `bun run dev` riapre il tuo workspace.

## Prossimi passi

[Collega un server Paper locale](/it/self-hosting/linking-servers/) oppure [controlla le porte](/it/self-hosting/configuration/).

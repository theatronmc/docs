---
title: Esegui Studio in locale
description: Avvia l'editor Community e accedi a un workspace locale.
verifiedAgainst: 99b5ae6
sidebar:
  order: 2
sourceHash: e506a928c4b9
---

Usa macOS o Linux con Git, Bun 1.4.2, Node.js 24 e un motore Docker in esecuzione con Compose v2 su un socket Unix locale.

```sh
git clone https://github.com/theatronmc/theatron.git
cd theatron
git switch --detach 99b5ae65097aba4954cd39a77c42dcb2ef2b05f6
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Apri [Studio](http://127.0.0.1:3391/login). Accedi come `owner@example.test` con la password in `.local/owner`. Tieni privata quella cartella. Contiene anche il materiale di firma del tuo workspace.

Premi Ctrl+C per fermare l'API e Studio. Esegui `bun run dev:stop` per fermare i servizi locali. Dallo stesso checkout, `bun run dev` riapre il tuo workspace.

Poi [collega un server Paper locale](/it/self-hosting/linking-servers/) oppure [controlla le porte](/it/self-hosting/configuration/).

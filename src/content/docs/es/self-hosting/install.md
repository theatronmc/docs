---
title: Ejecuta Studio en local
description: Inicia el editor de la Community e inicia sesión en un espacio de trabajo local.
verifiedAgainst: 99b5ae6
sidebar:
  order: 2
sourceHash: e506a928c4b9
---

Usa macOS o Linux con Git, Bun 1.4.2, Node.js 24 y un motor de Docker en marcha con Compose v2 en un socket Unix local.

```sh
git clone https://github.com/theatronmc/theatron.git
cd theatron
git switch --detach 99b5ae65097aba4954cd39a77c42dcb2ef2b05f6
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Abre [Studio](http://127.0.0.1:3391/login). Inicia sesión como `owner@example.test` con la contraseña de `.local/owner`. Mantén esa carpeta privada. También contiene el material de firma de tu espacio de trabajo.

Pulsa Ctrl+C para detener la API y Studio. Ejecuta `bun run dev:stop` para detener los servicios locales. Desde la misma copia de trabajo, `bun run dev` vuelve a abrir tu espacio de trabajo.

A continuación, [conecta un servidor Paper local](/es/self-hosting/linking-servers/) o [comprueba los puertos](/es/self-hosting/configuration/).

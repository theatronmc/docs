---
title: Ejecuta Studio en local
description: Instala los requisitos, inicia el editor y la API de la Community preview desde el repositorio Core e inicia sesión en tu espacio de Studio local.
verifiedAgainst: 99b5ae6
sidebar:
  order: 2
sourceHash: c6665c16fd78
---

Esta guía inicia el editor y la API de la Community preview en tu propio equipo. No necesitas un servidor de Minecraft.

## Antes de empezar

Usa macOS o Linux con:

- Git
- Bun 1.4.2
- Node.js 24
- Un motor de Docker en marcha con Compose v2 en un socket Unix local

## Inicia el espacio de trabajo

Clona el repositorio, cambia a la revisión con la que se verificó esta guía e inicia el espacio de trabajo.

```sh
git clone https://github.com/theatronmc/theatron.git
cd theatron
git switch --detach 99b5ae65097aba4954cd39a77c42dcb2ef2b05f6
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

El comando `bun run dev` inicia Studio, la API y PostgreSQL. Consulta los [servicios locales](/es/self-hosting/configuration/) para ver sus puertos.

## Inicia sesión

Abre [Studio](http://127.0.0.1:3391/login). Inicia sesión como `owner@example.test` con la contraseña de `.local/owner`. Mantén esa carpeta privada. También contiene el material de firma de tu espacio de trabajo. Usa solo datos de ejemplo.

Si pierdes la contraseña, sigue [Recupera al propietario](/es/self-hosting/operations/#recupera-al-propietario).

## Detén y vuelve a abrir

Pulsa Ctrl+C para detener la API y Studio. Ejecuta `bun run dev:stop` para detener los servicios locales. Desde la misma copia de trabajo, `bun run dev` vuelve a abrir tu espacio de trabajo.

## Siguiente

[Conecta un servidor Paper local](/es/self-hosting/linking-servers/) o [comprueba los puertos](/es/self-hosting/configuration/).

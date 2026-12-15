---
title: Servicios locales
description: Mira qué puerto usa cada servicio local, qué comando lo inicia y qué mantener privado cuando ejecutas la Community preview en tu equipo.
verifiedAgainst: 99b5ae6
sidebar:
  order: 3
sourceHash: fcf218be1ab6
---

Ejecuta los comandos desde la raíz del repositorio de Core. Inicia solo una copia del espacio de desarrollo a la vez.

## Puertos y comandos

| Servicio                  | Puerto local | Comando de inicio   |
| ------------------------- | ------------ | ------------------- |
| Studio                    | 3391         | `bun run dev`       |
| API                       | 3390         | `bun run dev`       |
| PostgreSQL                | 54329        | `bun run dev`       |
| Redis                     | 16379        | `bun run dev:packs` |
| Almacenamiento de objetos | 19000        | `bun run dev:packs` |
| Paper                     | 25579        | `bun run paper`     |

## Qué comando usar

- `bun run dev` inicia Studio, la API y PostgreSQL. Úsalo para una sesión solo del editor.
- `bun run dev:packs` también inicia la API y Studio, además de Redis y el almacenamiento de objetos. Detén el proceso del editor antes de cambiar a él. Úsalo cuando [conectes Paper](/es/self-hosting/linking-servers/).
- `bun run paper` inicia el servidor Paper local. Ejecútalo en una segunda terminal.

## Mantén privados tus datos

Mantén juntos los volúmenes de Docker y el directorio `.local` privado de la copia de trabajo. Cualquiera en la misma máquina que tenga la URL de un paquete de recursos terminado puede descargar ese paquete. Mantén los servicios de desarrollo en loopback y no reenvíes nunca el puerto de Paper.

## Más detalles

Consulta los [scripts de desarrollo](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/scripts) para ver las definiciones de los servicios y [operaciones](/es/self-hosting/operations/) para reiniciar y recuperar.

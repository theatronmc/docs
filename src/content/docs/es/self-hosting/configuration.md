---
title: Servicios locales
description: Comprueba qué puertos y procesos necesita la Community preview.
verifiedAgainst: 99b5ae6
sidebar:
  order: 3
sourceHash: f0f0146feef1
---

Ejecuta los comandos desde la raíz del repositorio de Core. Inicia solo una copia del espacio de desarrollo a la vez.

| Servicio                  | Puerto local | Comando de inicio   |
| ------------------------- | ------------ | ------------------- |
| Studio                    | 3391         | `bun run dev`       |
| API                       | 3390         | `bun run dev`       |
| PostgreSQL                | 54329        | `bun run dev`       |
| Redis                     | 16379        | `bun run dev:packs` |
| Almacenamiento de objetos | 19000        | `bun run dev:packs` |
| Paper                     | 25579        | `bun run paper`     |

El comando de los paquetes también inicia la API y Studio. Detén el proceso del editor antes de cambiar a él. Mantén juntos los volúmenes de Docker y el directorio `.local` privado de la copia de trabajo. Cualquiera en la misma máquina que tenga la URL de un paquete de recursos terminado puede descargar ese paquete.

Consulta los [scripts de desarrollo](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/scripts) para ver las definiciones de los servicios y [operaciones](/es/self-hosting/operations/) para reiniciar y recuperar.

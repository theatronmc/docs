---
title: Reinicia y recupera
description: Reabre la preview, restablece la contraseña del propietario local y comprueba las dependencias de Paper.
verifiedAgainst: 99b5ae6
sidebar:
  order: 5
sourceHash: 3f7b9bbd6efb
---

## Detén y reinicia

Escribe `stop` en la consola de Paper y espera a que se apague. Pulsa Ctrl+C en la terminal que ejecuta Studio. Ejecuta `bun run dev:stop` desde la raíz del repositorio. Conserva los volúmenes y el directorio `.local`.

Para una sesión solo del editor usa `bun run dev`. Para un servidor vinculado usa `bun run dev:packs` e inicia `bun run paper` en una segunda terminal. Vuelve a compilar el plugin después de cambiar su código. Ejecuta `bun run paper:flow` después de compilar de nuevo las extensiones de ejemplo. Unos bytes de extensión cambiados requieren una versión nueva.

## Recupera al propietario

Prueba primero la contraseña de `.local/owner`. Si necesitas una de reemplazo, detén la API y Studio. Desde la misma copia de trabajo ejecuta `bun run owner:recover`. Esto levanta el bloqueo del propietario local y reemplaza el archivo de la contraseña. Reinicia Studio e inicia sesión de nuevo.

Si se interrumpe, conserva `.local/owner.next` de forma privada antes de reintentar. Puede contener la contraseña nueva. Sigue el [procedimiento de recuperación](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#recover-the-local-owner). La recuperación de la contraseña no puede restaurar una base de datos perdida.

## Comprueba una descarga fallida

Vuelve a ejecutar `bun run paper:fetch` tras una interrupción de la red. Si un archivo local no supera la verificación, aparta el archivo que no coincide antes de reintentar. Deja las sumas de comprobación en su sitio.

## Siguiente

- [Servicios locales](/es/self-hosting/configuration/) enumera los puertos y el comando que inicia cada servicio.
- [Conecta Paper](/es/self-hosting/linking-servers/) explica la configuración de un servidor local vinculado.
- [Solución de problemas](/es/troubleshooting/) trata un cambio publicado que no aparece.

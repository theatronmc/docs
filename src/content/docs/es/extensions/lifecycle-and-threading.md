---
title: Ciclo de vida e hilos
description: Cómo carga, activa, recarga y detiene Theatron una extensión, qué hilo ejecuta tu código y qué bloquea una extensión.
sidebar:
  order: 3
sourceHash: 40f5b5d7a9ab
---

El código de una extensión se ejecuta dentro del proceso de Paper con los mismos derechos que cualquier plugin. Theatron comprueba la estructura, la ABI, los objetivos y los proveedores declarados de un JAR antes de cargarlo. No limita lo que hace el código.

## En el servidor

1. **Carga.** Theatron lee el JAR, comprueba el descriptor de ejecución y la ABI, valida el manifiesto, comprueba que el objetivo del servidor esté en la lista y resuelve los plugins proveedores declarados. Un JAR que falla se rechaza con una línea en la consola.
2. **`register(entries)`.** Registra un ejecutor para cada entrada que declaró el blueprint, con los mismos ids y familias, y nada más. No inicies tareas, no añadas listeners ni llames a otros plugins aquí.
3. **`initialize(context)`.** Opcional. Theatron lo llama cuando se activa la extensión, después de que todos los plugins se hayan habilitado y todos los proveedores declarados se hayan resuelto. Obtén aquí lo que pertenece a la extensión en conjunto: la API de otro plugin, listeners y tareas programadas.
4. **Ejecución.** Los grafos se ejecutan y llaman a tus ejecutores.
5. **`shutdown(context)`.** Opcional. Theatron lo llama cuando desactiva la extensión, por ejemplo al deshabilitar el plugin, al eliminarlo, al reemplazarlo en una recarga, al deshabilitar un proveedor o tras un `initialize` fallido. Libera todo lo que obtuvo `initialize` y tolera que `initialize` se haya completado solo en parte.

`context.logger` escribe en el registro de Theatron, con el id de la extensión como prefijo.

## Presupuesto de los hooks

`initialize` y `shutdown` se ejecutan en el hilo del servidor con un presupuesto de 5 segundos cada uno. Theatron no puede interrumpir un hook. Detecta que se ha excedido cuando el hook termina, y hasta entonces el hilo del servidor queda bloqueado. Mantén los hooks cortos. Haz la E/S mediante la API asíncrona del otro plugin, o en una tarea que inicies y canceles más tarde.

Un `initialize` que lanza una excepción o se excede bloquea la extensión como `activation_failed`.

## Hilos

- Los grafos se ejecutan en el hilo del servidor. Llama a los contratos de módulo, `context.contracts.require(...)`, en ese hilo. Rechazan otros hilos.
- Declara las condiciones y los valores como `pure`. No deben cambiar nada y deben devolver rápido.
- Las acciones y los comportamientos son funciones `suspend`. Nunca bloquees el hilo del servidor. Usa `context.awaitCompletion(future)` para un `CompletionStage` y `context.pauseTicks(n)` para las esperas. Ambos se reanudan en el hilo del servidor.
- Si se retira un grafo mientras una acción espera, solo se cancela la espera. Una operación que otro plugin ya aceptó puede terminar igualmente.
- Un ejecutor de eventos se suscribe y devuelve un `AutoCloseable`. Theatron lo cierra cuando el grafo se detiene.

## Recarga

`/theatron extensions reload` vuelve a escanear `plugins/Theatron/extensions/local/`. Mantiene activas las extensiones cuyos JAR y dependencias no han cambiado. Desactiva las extensiones afectadas en orden inverso de dependencia, carga los reemplazos y vuelve a intentar cargar las extensiones bloqueadas. Cada cargador de clases reemplazado tiene su propio estado estático.

## Estados bloqueados

`/theatron extensions` lista cada extensión como `active` o `blocked` con un motivo.

| Motivo                  | Significado                                                                  |
| ----------------------- | ---------------------------------------------------------------------------- |
| `provider_missing`      | Un plugin proveedor declarado no está instalado o está deshabilitado.        |
| `provider_incompatible` | La versión del proveedor está fuera del rango declarado, o no se puede leer. |
| `activation_failed`     | `initialize` lanzó una excepción o excedió su presupuesto.                   |

Una extensión bloqueada, y toda extensión que dependa de ella, no se carga. Las demás siguen funcionando. Los grafos que usan una extensión bloqueada se omiten y se informa de ello. `/theatron extensions reload` vuelve a intentar cargar una extensión local bloqueada. Si un plugin proveedor se deshabilita en ejecución, los grafos de la extensión se detienen, se ejecuta su `shutdown` y aparece como `provider_missing`.

Los JAR que no pasan las comprobaciones de carga aparecen como `refused` con un motivo, como un id duplicado o un id que pertenece a una extensión propia de Theatron.

## Siguiente

- [Proveedores y licencias](/es/extensions/providers-and-licensing/) para declarar un plugin proveedor y gestionar uno que falta.
- [Compatibilidad](/es/extensions/compatibility/) para la ABI y los objetivos de Paper que deben coincidir.
- [Solución de problemas](/es/troubleshooting/#una-extensión-no-se-carga) cuando una extensión no se carga.

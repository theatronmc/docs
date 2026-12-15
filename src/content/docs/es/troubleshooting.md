---
title: Solución de problemas
description: Arregla un servidor que no se conecta y un cambio publicado que no aparece en el juego.
sidebar:
  order: 1
sourceHash: 79cd58cddc96
---

## El servidor no se conecta después de enlazarlo

Repasa estas causas. Cada una impide que el plugin llegue a Theatron.

- **El servidor usa Paper.** Los servidores Spigot y vanilla no pueden cargar el plugin. Comprueba tu versión con las [versiones de Paper compatibles](/es/extensions/compatibility/#objetivos-de-paper).
- **El plugin está en la carpeta `plugins`**, y reiniciaste el servidor después de añadirlo.
- **Ejecutaste el comando** en la consola, o en el juego como operador.
- **El comando es reciente.** Un comando de enlace funciona durante 15 minutos. Selecciona **New command** en Studio y ejecuta el nuevo.
- **El servidor tiene acceso a internet.** Si tu servidor está detrás de un cortafuegos, permite las conexiones salientes por el puerto 443 hacia `engine.theatronmc.com`.

Si un servidor que antes se conectó aparece como **Offline**, el plugin no responde. Reinicia el servidor de Minecraft. Studio se actualiza solo cuando el plugin se vuelve a conectar.

## Un cambio publicado no aparece

- **Comprueba que publicaste.** Una página guardada es un borrador. Consulta [borradores y publicación](/es/concepts/drafts-and-publishing/).
- **Comprueba el estado.** Si **Publish** dice **Blocked**, corrige primero los problemas de la lista. Si dice **Restart needed**, reinicia el servidor de Minecraft.
- **Comprueba la entrega.** El historial muestra si una publicación está en espera, ha fallado o está activa. Reintenta desde allí una entrega fallida.
- **Comprueba que el servidor está en línea.** Un servidor sin conexión recibe el cambio cuando vuelve.
- **Comprueba el paquete de recursos.** Un cambio con texturas personalizadas necesita un paquete, y los jugadores deben aceptarlo. Sal del servidor, vuelve a entrar y acepta el paquete.
- **Comprueba el nodo.** Un nodo que tu servidor todavía no puede ejecutar se queda en el borrador y no se puede publicar. Consulta [de dónde vienen los nodos](/es/concepts/flow/#de-dónde-vienen-los-nodos).

## Una extensión no se carga

Esto se aplica si instalaste extensiones. Consulta los [estados bloqueados](/es/extensions/lifecycle-and-threading/#estados-bloqueados) para ver los motivos y las soluciones.

## Sigues atascado

Pregunta en el [Discord de Theatron](https://discord.gg/theatronmc). Informa de un problema de seguridad de forma privada, como se describe en la [política de seguridad](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/SECURITY.md).

Si ejecutas Theatron en tu propio equipo, lee [operaciones](/es/self-hosting/operations/).

---
title: Resumen de las extensiones
description: Qué es una extensión de Theatron, qué puede añadir a Flow y cómo se compilan, instalan y se confía en las extensiones.
sidebar:
  order: 1
sourceHash: 150d686b8820
---

Una extensión es una biblioteca de Kotlin que añade entradas a Flow: eventos, condiciones, valores, acciones y comportamientos. Luego los creadores conectan esas entradas en Studio como cualquier nodo integrado.

Las extensiones también pueden conectar Flow con otros plugins de Minecraft. La [plantilla inicial](https://github.com/theatronmc/extension-template) incluye un ejemplo que llama a la API de LuckPerms. Lee [proveedores y licencias](/es/extensions/providers-and-licensing/) para declarar un plugin así y comprobar sus condiciones de licencia.

## Cómo se construye una extensión

Una extensión tiene dos clases:

- El **blueprint** se ejecuta solo al compilar. Describe la extensión: su id, su versión, los contratos de módulo que usa y sus entradas con sus campos y puertos. Gradle convierte esta descripción en `extension.json`.
- El **runtime** se carga en el servidor. Registra un ejecutor para cada entrada que declaró el blueprint.

El SDK y su plugin de Gradle son código [Apache-2.0](https://github.com/theatronmc/extension-sdk/blob/main/LICENSE). El grupo de Gradle es `com.apeyron.theatron` y el ID del plugin es `com.apeyron.theatron.extension`.

## Compila, instala, recarga

1. [Compila un JAR](/es/extensions/quickstart/) para el objetivo de Paper que ejecuta tu servidor.
2. Copia el JAR en `plugins/Theatron/extensions/local/`.
3. Ejecuta `/theatron extensions reload`.

El cargador mantiene activas las extensiones sin cambios y reemplaza las que han cambiado. Las extensiones propias de Theatron solo cambian al reiniciar el servidor.

## Confianza

Las extensiones locales no están firmadas ni aisladas. Se ejecutan con los derechos de cualquier plugin de Paper, y pueden usar la API de Paper, otros plugins, el sistema de archivos y la red. Instala solo compilaciones de fuentes en las que confíes.

El espacio de nombres `theatron:` está reservado para las extensiones propias de Theatron. Elige un espacio de nombres propio.

## Siguiente

- [Crea tu primera extensión](/es/extensions/quickstart/)
- [Ciclo de vida e hilos](/es/extensions/lifecycle-and-threading/)
- [Compatibilidad](/es/extensions/compatibility/)
- [Proveedores y licencias](/es/extensions/providers-and-licensing/)

---
title: Crea tu primera extensión
description: Compila la plantilla inicial de Kotlin en un JAR, instala la extensión en un servidor Paper y comprueba que Theatron la carga.
sidebar:
  order: 2
sourceHash: 21fffb305478
---

La [plantilla de extensión](https://github.com/theatronmc/extension-template) contiene dos ejemplos independientes. El módulo `basic` registra un evento de entrada con una salida de jugador con tipo y una acción de saludo con una entrada de texto editable. El módulo `luckperms` registra una condición y una acción que llaman a la API de LuckPerms.

## Antes de empezar

- JDK 21 para ejecutar Gradle.
- Un servidor Paper con Theatron vinculado. Consulta cómo [vincular Minecraft](/es/getting-started/link-minecraft/).
- La versión exacta de Paper de tu servidor. Ejecuta `/version` en la consola si no estás seguro.

## Compila

Descarga o clona la plantilla. En la carpeta con `gradlew`, ejecuta:

```sh
./gradlew build -Ptheatron.target=paper-1.21.4
```

Sustituye `paper-1.21.4` por el objetivo de tu servidor. Consulta [objetivos de Paper](/es/extensions/compatibility/#objetivos-de-paper). El wrapper descarga el SDK de Theatron y su plugin de Gradle del repositorio público de Maven.

Cada módulo escribe un JAR ligero, un sobre de versión y una entrada de catálogo en `build/libs/`. El objetivo forma parte del nombre de cada archivo. El sobre registra el objetivo, los resúmenes del manifiesto y del artefacto, el espacio de nombres del publicador y la revisión del código fuente.

## Instala

1. Copia el JAR de tu objetivo en `plugins/Theatron/extensions/local/`.
2. Ejecuta `/theatron extensions reload`.
3. Ejecuta `/theatron extensions <id>` con el id de la extensión para ver su estado.

El ejemplo de LuckPerms necesita LuckPerms en el rango `5.4..<6`.

## Úsala en Flow

Para el módulo `basic`, conecta **When a player joins** con **Greet** y **Player name** con **Player name**. Escribe el texto del saludo, publica y vuelve a entrar al servidor. El mensaje de chat contiene tu nombre.

## Hazla tuya

Cambia el nombre del ejemplo antes de publicar nada.

| Pieza                             | Dónde cambiarla                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------ |
| Espacio de nombres del publicador | `namespace` en el archivo de compilación raíz, y el prefijo de cada ID de extensión y de entrada |
| Paquete de Kotlin                 | Archivos y directorios de código, y el nombre de la clase `blueprint` en cada módulo             |
| Nombres de artefactos             | `artifactName` en el archivo de compilación de cada módulo                                       |
| Módulos                           | Directorios de los módulos e `include(...)` en `settings.gradle.kts`                             |

## Compila con un asistente de IA

Abre la carpeta que contiene `gradlew` en tu asistente de programación y describe el comportamiento que quieres en tu propio idioma. La plantilla incluye [instrucciones para asistentes](https://github.com/theatronmc/extension-template/blob/main/AGENTS.md).

## Comprueba cada objetivo

Lista los objetivos y compila cada uno:

```sh
./gradlew -q printTheatronTargets | while IFS= read -r target; do
  ./gradlew build "-Ptheatron.target=$target" || exit
done
```

Luego confirma que la comprobación de compatibilidad detecta una ABI que no coincide. Este comando debe fallar:

```sh
./gradlew checkTheatronCompatibility -PtheatronAbi=6
```

## Siguiente

Lee [ciclo de vida e hilos](/es/extensions/lifecycle-and-threading/) antes de añadir listeners, trabajo programado o llamadas a otros plugins.

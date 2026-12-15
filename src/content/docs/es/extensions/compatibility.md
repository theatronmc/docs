---
title: Compatibilidad
description: Objetivos de Paper, la ABI de ejecución, versiones de Java y Kotlin y requisitos del servidor que debe cumplir una extensión para cargarse.
sidebar:
  order: 4
sourceHash: cd4f429c85fc
---

Una extensión solo se carga cuando su compilación coincide con el servidor. Esta página explica qué debe coincidir.

## Objetivos de Paper

Un JAR se compila para un objetivo de Paper. El plugin de Theatron admite estos objetivos:

| Objetivo        | Minecraft | Java para la compilación |
| --------------- | --------- | ------------------------ |
| `paper-1.21.4`  | 1.21.4    | 21                       |
| `paper-1.21.6`  | 1.21.6    | 21                       |
| `paper-1.21.7`  | 1.21.7    | 21                       |
| `paper-1.21.8`  | 1.21.8    | 21                       |
| `paper-1.21.10` | 1.21.10   | 21                       |
| `paper-1.21.11` | 1.21.11   | 21                       |
| `paper-26.1.2`  | 26.1.2    | 25                       |
| `paper-26.2`    | 26.2      | 25                       |
| `paper-26.3`    | 26.3      | 25                       |

Esta lista procede de los [objetivos del plugin](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/apps/plugin/targets.json) de Core 99b5ae6. El SDK con el que compilas decide qué objetivos existen. Cuando un objetivo declarado no es compatible, la compilación falla y muestra los compatibles.

`./gradlew build` empaqueta el primer objetivo de la lista. Elige otro con `-Ptheatron.target=<target>`. Cada objetivo tiene su propio JAR, `.release.json` y `.catalog.json` en `build/libs/`.

## ABI de ejecución

Cada versión del SDK implementa una ABI de ejecución. Theatron carga una extensión solo cuando su ABI es exactamente la del host. No hay rango ni compatibilidad entre ABI.

Si pasas a un SDK con otra ABI sin adaptar tu código, la compilación se detiene y te lo dice. Cuando lo hayas adaptado, actualiza `theatronAbi`.

## Versiones en la plantilla

La plantilla fija cada versión una sola vez, en `gradle.properties`.

| Propiedad         | Significado                                                                            |
| ----------------- | -------------------------------------------------------------------------------------- |
| `theatronVersion` | La versión de Theatron cuyo SDK y plugin de Gradle usan las extensiones para compilar. |
| `theatronAbi`     | La ABI de ejecución que implementa ese SDK.                                            |
| `kotlinVersion`   | El compilador de Kotlin. Debe ser igual o más reciente que el Kotlin del host.         |

El wrapper de Gradle fija la versión de Gradle, y coincide con Core.

## Requisitos del servidor

Una extensión solo se ejecuta cuando están disponibles los contratos de módulo que nombra. Los dos ejemplos de la plantilla nombran el contrato de Flow, `theatron:flow`. Cuando el módulo de Flow no está cargado, los ejemplos se rechazan con `dependency_unresolved`.

Los disparadores de región en un flow necesitan el módulo de Regiones de Theatron, que necesita WorldGuard y WorldEdit. El módulo de Flow en sí no los necesita.

El ejemplo de LuckPerms también necesita LuckPerms dentro del rango declarado.

## Kotlin

El host incluye una única biblioteca estándar de Kotlin. El plugin de Theatron compila tu código con la versión de lenguaje y de API del Kotlin del host. Un compilador más nuevo no puede emitir llamadas que la biblioteca del host no tiene. Un compilador más antiguo que el del host hace fallar la compilación.

## Qué contiene el JAR

Solo tus clases, `extension.json` y `theatron-extension-runtime.json`. No incluyas el SDK, los contratos de módulo, Gson, la biblioteca estándar de Kotlin, la API de Paper ni la API de un proveedor. Son solo de compilación porque las proporciona el servidor.

## Qué hace fallar la compilación

`check`, y por tanto `build`, ejecuta `checkTheatronCompatibility`. Falla cuando:

- la ABI declarada difiere de la ABI del SDK;
- un objetivo declarado no es compatible con el SDK;
- el objetivo seleccionado no es uno de los objetivos declarados del módulo.

La compilación también falla cuando el descriptor del blueprint no valida, cuando el id de la extensión no empieza por el `namespace` del módulo y cuando tu Kotlin es más antiguo que el del host.

## Siguiente

- [Crea tu primera extensión](/es/extensions/quickstart/) para ver los pasos de compilación e instalación.
- [Ciclo de vida e hilos](/es/extensions/lifecycle-and-threading/) para saber qué bloquea una extensión en el servidor.
- [Proveedores y licencias](/es/extensions/providers-and-licensing/) para los plugins, como LuckPerms, a los que llama una extensión.

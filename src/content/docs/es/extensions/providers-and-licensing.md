---
title: Proveedores y licencias
description: Llama a otro plugin de Paper desde una extensión, declara el plugin como proveedor, gestiona uno que falta y respeta los términos de licencia.
sidebar:
  order: 5
verifiedAgainst: 99b5ae6
sourceHash: ea5946d60207
---

Un proveedor es otro plugin de Paper cuya API llama directamente una extensión. El módulo `luckperms/` de la plantilla es un ejemplo. Nada en Theatron depende de LuckPerms.

## Declara un proveedor

Añade dos cosas al `build.gradle.kts` del módulo:

```kotlin
dependencies {
    compileOnly("net.luckperms:api:5.4")
}

theatron {
    extension {
        paper {
            dependency("LuckPerms", "5.4..<6")
        }
    }
}
```

- `compileOnly` da la API al compilador sin empaquetar la API. El plugin proveedor aporta sus clases en el servidor.
- `dependency(plugin, range)` nombra el plugin tal como lo conoce Paper, que es su `name` en `plugin.yml` o `paper-plugin.yml` (se compara sin distinguir mayúsculas), y las versiones que acepta la extensión.

| Rango        | Acepta                                |
| ------------ | ------------------------------------- |
| (omitido)    | Cualquier versión.                    |
| `5.4..`      | 5.4 o más reciente.                   |
| `5.4..<6`    | Desde 5.4 hasta 6, sin incluir el 6.  |
| `5.4..<=5.9` | Desde 5.4 hasta 5.9, incluido el 5.9. |

Las versiones son números separados por puntos con uno a cuatro componentes, y un componente que falta cuenta como cero. Las declaraciones llegan a `extension.json` como `providers`: como máximo 16, uno por plugin.

Tu extensión ve la API del host y las clases de los plugins que declara y que se han resuelto. Las clases de otros plugins le son invisibles, así que declara todos los plugins a los que llamas.

## Proveedores que faltan o son incompatibles

Theatron resuelve los proveedores cuando activa la extensión, después de que todos los plugins se hayan habilitado:

- Un plugin que falta o está deshabilitado bloquea la extensión como `provider_missing`.
- Una versión fuera del rango, o que Theatron no puede leer, la bloquea como `provider_incompatible`.

Solo se bloquean las extensiones que declaran el plugin. El resto del servidor y las demás extensiones siguen funcionando. Los grafos que usan una extensión bloqueada se omiten y se informa de ello en Flow Check. Instala o actualiza el plugin y ejecuta `/theatron extensions reload` para que las extensiones locales lo intenten de nuevo.

Escribe `initialize` de modo que falle de forma explícita cuando la API no se pueda usar, como hace `LuckPermsProvider.get()`, y no deje entradas que no hacen nada en silencio.

## Qué hacen los ejemplos en un servidor

| Entrada                | Efecto en el servidor                                                                                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Player joins (example) | Escucha las entradas de jugadores. No cambia nada.                                                                                                                     |
| Greet the player       | Envía un mensaje de chat al jugador.                                                                                                                                   |
| Player is in group     | Lee la pertenencia a grupos de LuckPerms. No cambia nada.                                                                                                              |
| Add player to group    | Añade al jugador a un grupo de LuckPerms. Un grupo puede tener cualquier permiso, incluidos los administrativos, así que un grafo que use este nodo puede concederlos. |

Mantén una tabla como esta en el README de tu propia extensión para que los operadores sepan qué instalan.

## No incluyas nunca JAR de terceros

Mantén cada API de proveedor como `compileOnly`. Incluir la API de otro plugin en tu jar carga una segunda copia de sus clases, falla en ejecución cuando las versiones difieren y puede incumplir la licencia de la API. Las reglas de jar de Theatron también rechazan clases duplicadas del SDK, de Kotlin y de Gson.

## Licencias

- La plantilla tiene licencia MIT, y tu extensión puede usar la licencia que elijas.
- La API de LuckPerms (`net.luckperms:api`) tiene licencia MIT. Compilar contra ella no pone su código en tu jar.
- Comprueba la licencia de cualquier API de plugin antes de depender de ella. Algunas restringen cómo se puede usar o redistribuir. `compileOnly` evita redistribuirla, pero los términos de uso se siguen aplicando a tu extensión.

## Relacionado

- [Ciclo de vida e hilos](/es/extensions/lifecycle-and-threading/)
- [Compatibilidad](/es/extensions/compatibility/)

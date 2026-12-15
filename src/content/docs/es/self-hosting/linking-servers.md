---
title: Conecta Paper
description: Vincula un servidor Paper 1.21.4 local y publica un mensaje de bienvenida.
verifiedAgainst: 99b5ae6
sidebar:
  order: 4
sourceHash: f00c811b0a23
---

Primero [crea un espacio de trabajo](/es/self-hosting/install/). Instala JDK 21 y configura `JAVA_HOME` y tu ruta en ambas terminales. Detén el editor con Ctrl+C. Desde la raíz del repositorio ejecuta

```sh
bun run dev:packs
```

Déjalo en marcha. En otra terminal, desde el mismo directorio, compila el plugin y descarga los JAR fijados del servidor y de los proveedores.

```sh
bun run build:paper
bun run paper:fetch
```

El paso de descarga usa curl y verifica los archivos. Para la instalación manual consulta la [lista de archivos y sumas de comprobación](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#publish-to-a-local-paper-server).

Lee el [EULA de Minecraft](https://www.minecraft.net/eula). Si estás de acuerdo, crea `.local/paper/eula.txt` con el contenido `eula=true`. Ejecuta `bun run paper`. Este servidor usa autenticación sin conexión. Cualquiera en tu ordenador puede entrar. No reenvíes nunca su puerto.

1. En Studio selecciona **Connect my server**, escribe un nombre y elige **Create and connect**. Ejecuta el comando de vinculación generado en la consola de Paper. Trata el token como privado.
2. Cuando el servidor esté en línea en Studio, escribe `stop` en la consola de Paper. Ejecuta `bun run paper:flow` y luego `bun run paper` en la misma terminal. Esto carga las extensiones del ejemplo.
3. En **Studio → Flow**, crea la primera página. Añade **Player arrives** y **Send message**. Conecta **out** con **Run**, escribe un saludo y guarda la página.
4. Abre **Publish**, revisa los cambios y selecciona **Publish without a message**. Espera a que se aplique la actualización.
5. Entra en `127.0.0.1:25579` con Minecraft Java 1.21.4 y acepta el paquete de recursos. Busca tu saludo en el chat.

Consulta [operaciones](/es/self-hosting/operations/) para detener y reiniciar esta configuración.

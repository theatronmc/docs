---
title: Conecta Paper
description: Vincula un servidor Paper 1.21.4 local a Studio, publica un Flow que envía un mensaje de bienvenida y velo en el chat cuando entres en el servidor.
verifiedAgainst: 99b5ae6
sidebar:
  order: 4
sourceHash: c461d6be82ed
---

Esta guía conecta un servidor Paper 1.21.4 local a tu espacio de trabajo y le publica un mensaje de bienvenida. La página [Community preview](/es/self-hosting/overview/) compara las configuraciones.

## Antes de empezar

- [Crea un espacio de trabajo](/es/self-hosting/install/).
- Instala JDK 21 y configura `JAVA_HOME` y tu ruta en ambas terminales.
- Detén el editor con Ctrl+C.

## Inicia los servicios

Desde la raíz del repositorio ejecuta

```sh
bun run dev:packs
```

Déjalo en marcha.

## Compila el plugin y descarga Paper

En otra terminal, desde el mismo directorio, compila el plugin y descarga los JAR fijados del servidor y de los proveedores.

```sh
bun run build:paper
bun run paper:fetch
```

El paso de descarga usa curl y verifica los archivos. Para la instalación manual consulta la [lista de archivos y sumas de comprobación](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#publish-to-a-local-paper-server). Si una descarga falla, consulta [Comprueba una descarga fallida](/es/self-hosting/operations/#comprueba-una-descarga-fallida).

## Acepta el EULA e inicia Paper

Lee el [EULA de Minecraft](https://www.minecraft.net/eula). Si estás de acuerdo, crea `.local/paper/eula.txt` con el contenido `eula=true`. Ejecuta `bun run paper`. Este servidor usa autenticación sin conexión. Cualquiera en tu ordenador puede entrar. No reenvíes nunca su puerto.

## Conecta y publica

1. En Studio selecciona **Connect my server**, escribe un nombre y elige **Create and connect**. Ejecuta el comando de vinculación generado en la consola de Paper. Trata el token como privado.
2. Cuando el servidor esté en línea en Studio, escribe `stop` en la consola de Paper. Ejecuta `bun run paper:flow` y luego `bun run paper` en la misma terminal. Esto carga las extensiones del ejemplo.
3. En **Studio → Flow**, crea la primera página. Añade **Player arrives** y **Send message**. Conecta **out** con **Run**, escribe un saludo y guarda la página.
4. Abre **Publish**, revisa los cambios y selecciona **Publish without a message**. Espera a que se aplique la actualización.

## Entra en el servidor

Entra en `127.0.0.1:25579` con Minecraft Java 1.21.4 y acepta el paquete de recursos. Busca tu saludo en el chat.

## Detén y reinicia

Consulta [operaciones](/es/self-hosting/operations/) para detener y reiniciar esta configuración.

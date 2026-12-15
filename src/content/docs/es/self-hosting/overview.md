---
title: Community preview
description: Elige si ejecutas solo Studio o un mundo de prueba Paper local en el que puedes jugar, y mira qué preparar antes de configurar la Community preview.
verifiedAgainst: 99b5ae6
sidebar:
  order: 1
sourceHash: e32115515a94
---

La Community preview se ejecuta en tu propio equipo. Elige la configuración que encaje con lo que quieres probar.

## Elige una configuración

| Configuración              | Qué obtienes                                                                                                                                                                | Guía                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Solo el editor             | Studio y la API. Puedes explorar el editor y probar un cambio sin ejecutar Minecraft. Docker ejecuta los servicios locales de apoyo.                                        | [Ejecuta Studio en local](/es/self-hosting/install/) |
| Mundo de prueba para jugar | Añade un worker de paquetes, almacenamiento, el plugin y un servidor Paper 1.21.4 local, para que veas un cambio en el juego. La primera compilación descarga dependencias. | [Conecta Paper](/es/self-hosting/linking-servers/)   |

Bun y Node ejecutan la aplicación desde tu copia de trabajo.

## Antes de empezar

- macOS o Linux.
- Git, Bun 1.4.2 y Node.js 24.
- Un motor de Docker en marcha con Compose v2 en un socket Unix local.
- Para jugar en el mundo de prueba, también JDK 21 y un cliente de Minecraft Java 1.21.4.

## Mantén todo en local

Mantén los servicios de desarrollo en loopback. El servidor de ejemplo usa autenticación sin conexión, así que no reenvíes nunca su puerto. Mantén privado el directorio `.local`, porque contiene el material de firma de tu espacio de trabajo. Para servidores públicos, el [producto alojado](https://www.theatronmc.com/) tiene una configuración aparte.

## Qué revisión siguen estas páginas

Estos pasos siguen [Core 99b5ae6](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6). Para otra revisión, usa la guía de contribución de tu copia de trabajo.

## Siguiente

- [Servicios locales](/es/self-hosting/configuration/) enumera los puertos y el comando que inicia cada servicio.
- [Reinicia y recupera](/es/self-hosting/operations/) explica cómo detener, reiniciar y recuperar al propietario local.
- [Estado de las versiones](/es/project-status/) indica qué incluye la preview y con qué licencia se publica.

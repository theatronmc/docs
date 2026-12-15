---
title: Community preview
description: Choose between running Studio alone or a playable local Paper test world, and see what to prepare before you set up the Community preview.
verifiedAgainst: 99b5ae6
sidebar:
  order: 1
---

The Community preview runs on your own machine. Pick the setup that fits what you want to try.

## Choose a setup

| Setup               | What you get                                                                                                                                         | Guide                                              |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Editor only         | Studio and the API. You can explore the editor and test a change without running Minecraft. Docker runs the local backing services.                  | [Run Studio locally](/en/self-hosting/install/)    |
| Playable test world | Adds a pack worker, storage, the plugin and a local Paper 1.21.4 server, so you can see an edit in the game. The first build downloads dependencies. | [Connect Paper](/en/self-hosting/linking-servers/) |

Bun and Node run the application from your checkout.

## Before you start

- macOS or Linux.
- Git, Bun 1.4.2 and Node.js 24.
- A running Docker engine with Compose v2 on a local Unix socket.
- For the playable test world, also JDK 21 and a Minecraft Java 1.21.4 client.

## Keep it local

Keep the development services on loopback. The sample server uses offline authentication, so never forward its port. Keep the `.local` directory private, because it holds signing material for your workspace. For public servers, the [hosted product](https://www.theatronmc.com/) has a separate setup.

## Which revision these pages follow

These steps follow [Core 99b5ae6](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6). For a different revision, use the contribution guide from your checkout.

## Next

- [Local services](/en/self-hosting/configuration/) lists the ports and the command that starts each service.
- [Restart and recover](/en/self-hosting/operations/) covers stopping, restarting and recovering the local owner.
- [Release status](/en/project-status/) says what the preview includes and how it is licensed.

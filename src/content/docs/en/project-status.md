---
title: Release status
description: See what the Community preview includes, what you can run on your own machine and which license covers the original Theatron code.
sidebar:
  order: 1
---

The [Community preview](https://github.com/theatronmc/theatron) is the public Theatron source. It includes Studio, the engine, the Paper plugin, a resource pack compiler and the worker. Studio and the plugin are the two parts that [how Theatron works](/en/how-it-works/) describes.

## What you can run

- **The editor alone.** [Run Studio locally](/en/self-hosting/install/) to explore the editor and test a change without running Minecraft. You do not need a hosted account.
- **A playable test world.** [Connect Paper](/en/self-hosting/linking-servers/) to add the plugin and a local Paper 1.21.4 server, then publish a welcome message and see it in the game.

## Keep it local

The sample server uses offline authentication and anyone on your computer can join. Keep the preview on your own machine, use sample data and never forward the server port. For public servers, the [hosted product](https://www.theatronmc.com/) has a separate setup.

## License

The original Community code uses [AGPL-3.0-only](https://github.com/theatronmc/theatron/blob/main/LICENSE). The [notices](https://github.com/theatronmc/theatron/blob/main/NOTICES.md) describe third-party materials and branding.

Extensions are separate. The SDK and its Gradle plugin are Apache-2.0 sources, and you can license your own extension as you choose. Read [providers and licensing](/en/extensions/providers-and-licensing/#licensing) for the details.

## Next

- [What is Theatron](/en/what-is-theatron/) defines the product in one page.
- [Community preview](/en/self-hosting/overview/) helps you choose a local setup.

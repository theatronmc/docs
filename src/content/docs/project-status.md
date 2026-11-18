---
title: Release status
description: What is public today and what is still being prepared.
---

Theatron is a working hosted product. Apeyron is preparing the core for a useful self-hosted release. The [public core repository](https://github.com/theatronmc/theatron) now holds the source of the core: the NestJS engine and API, the React panel, the Paper plugin, the resource-pack compiler and the shared packages. It has no licence file yet, no release, and no published binary, package or image. The only way to run it today is to build it from source, as its README describes.

The other repositories in the [GitHub organization](https://github.com/theatronmc) (launcher, relay, extension template and extension registry) contain a README only.

The planned self-hosted stack will let operators create and publish their own NPCs, quests, shops, items, Flows, and extensions without an Apeyron account. Apeyron Cloud will use the same public core. The optional Central store and payment service will remain separate.

The core repository also holds a Docker Compose deployment (`deploy/`) that builds the images from the source tree and runs the engine, panel, resource-pack worker, PostgreSQL and Redis. The [self-hosting section](/self-hosting/overview/) describes it. It is not a release: there is no published image, and a production instance cannot yet distribute the plugin to your servers, because that arrives with the public release.

This is a **target architecture**, not a statement that those deployment paths already work. Extension guides, and install paths backed by a release, will be added here when they can be verified.

For product capabilities available today, visit the [Theatron website](https://www.theatronmc.com/). The GitHub organization lists all the repositories of the open-source ecosystem.

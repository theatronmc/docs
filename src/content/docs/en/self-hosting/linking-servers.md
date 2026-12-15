---
title: Connect Paper
description: Link a local Paper 1.21.4 server to Studio, publish a Flow that sends a welcome message and see it in chat when you join the server.
verifiedAgainst: 99b5ae6
sidebar:
  order: 4
---

This guide connects a local Paper 1.21.4 server to your workspace and publishes a welcome message to it. The [Community preview](/en/self-hosting/overview/) page compares the setups.

## Before you start

- [Create a workspace](/en/self-hosting/install/).
- Install JDK 21 and set `JAVA_HOME` and your path in both terminals.
- Stop the editor with Ctrl+C.

## Start the services

From the repository root run

```sh
bun run dev:packs
```

Leave this running.

## Build the plugin and fetch Paper

In another terminal, from the same directory, build the plugin and fetch the pinned server and provider JARs.

```sh
bun run build:paper
bun run paper:fetch
```

The fetch step uses curl and verifies the files. For manual installation see the [file list and checksums](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#publish-to-a-local-paper-server). If a download fails, see [check a failed download](/en/self-hosting/operations/#check-a-failed-download).

## Accept the EULA and start Paper

Read the [Minecraft EULA](https://www.minecraft.net/eula). If you agree, create `.local/paper/eula.txt` containing `eula=true`. Run `bun run paper`. This server uses offline authentication. Anyone on your computer can join. Never forward its port.

## Connect and publish

1. In Studio select **Connect my server**, enter a name and choose **Create and connect**. Run the generated link command in the Paper console. Treat the token as private.
2. Once the server is online in Studio, type `stop` in the Paper console. Run `bun run paper:flow`, then `bun run paper` in the same terminal. This loads the extensions for the example.
3. In **Studio → Flow**, create the first page. Add **Player arrives** and **Send message**. Connect **out** to **Run**, enter a greeting and save the page.
4. Open **Publish**, review the changes and select **Publish without a message**. Wait for the update to apply.

## Join the server

Join `127.0.0.1:25579` with Minecraft Java 1.21.4 and accept the resource pack. Look for your greeting in chat.

## Stop and restart

See [operations](/en/self-hosting/operations/) to stop and restart this setup.

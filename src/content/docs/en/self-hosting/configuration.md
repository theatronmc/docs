---
title: Local services
description: Check which ports and processes the Community preview needs.
verifiedAgainst: 99b5ae6
sidebar:
  order: 3
---

Run the commands from the Core repository root. Start only one copy of the development workspace at a time.

| Service        | Local port | Start command       |
| -------------- | ---------- | ------------------- |
| Studio         | 3391       | `bun run dev`       |
| API            | 3390       | `bun run dev`       |
| PostgreSQL     | 54329      | `bun run dev`       |
| Redis          | 16379      | `bun run dev:packs` |
| Object storage | 19000      | `bun run dev:packs` |
| Paper          | 25579      | `bun run paper`     |

The packs command starts the API and Studio too. Stop the editor process before switching to it. Keep the Docker volumes and the checkout's private `.local` directory together. Anyone on the same machine with a finished resource pack URL can retrieve that pack.

See the [development scripts](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/scripts) for the service definitions and [operations](/en/self-hosting/operations/) for restart and recovery.

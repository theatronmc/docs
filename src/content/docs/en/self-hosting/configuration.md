---
title: Local services
description: See which ports each local service uses, which command starts it and what to keep private when you run the Community preview on your machine.
verifiedAgainst: 99b5ae6
sidebar:
  order: 3
---

Run the commands from the Core repository root. Start only one copy of the development workspace at a time.

## Ports and commands

| Service        | Local port | Start command       |
| -------------- | ---------- | ------------------- |
| Studio         | 3391       | `bun run dev`       |
| API            | 3390       | `bun run dev`       |
| PostgreSQL     | 54329      | `bun run dev`       |
| Redis          | 16379      | `bun run dev:packs` |
| Object storage | 19000      | `bun run dev:packs` |
| Paper          | 25579      | `bun run paper`     |

## Which command to use

- `bun run dev` starts Studio, the API and PostgreSQL. Use it for an editor-only session.
- `bun run dev:packs` starts the API and Studio too, plus Redis and object storage. Stop the editor process before switching to it. Use it when you [connect Paper](/en/self-hosting/linking-servers/).
- `bun run paper` starts the local Paper server. Run it in a second terminal.

## Keep your data private

Keep the Docker volumes and the checkout's private `.local` directory together. Anyone on the same machine with a finished resource pack URL can retrieve that pack. Keep the development services on loopback and never forward the Paper port.

## More detail

See the [development scripts](https://github.com/theatronmc/theatron/tree/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/scripts) for the service definitions and [operations](/en/self-hosting/operations/) for restart and recovery.

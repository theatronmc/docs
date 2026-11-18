---
title: Self-hosting overview
description: What running your own Theatron instance involves, what exists today and what does not.
---

Self-hosting means running the Theatron core on a Docker host you control: the engine and API, the
panel served from the same origin, a resource-pack build worker, PostgreSQL and Redis. Your Minecraft
servers link to your instance, not to Apeyron Cloud.

:::caution[Availability]
There is no release, no published image and no registry yet. The Compose files in the
[core repository](https://github.com/theatronmc/theatron) build the images on your machine from the
source tree, and these pages describe that tree. A production instance also cannot yet hand the plugin
to your servers; see the limitations below.
:::

## What you run

| Part | What it does |
|---|---|
| `app` | The engine API and the built panel on one origin. |
| `worker` | Builds resource packs with the compiler. |
| `migrate` | One-shot job that applies the database schema before the others start. |
| `postgres`, `redis` | Database, and the build queue. |

You bring an S3-compatible object storage service. A TLS reverse proxy is recommended, not required;
neither is included.

## What you need to know first

- One `app` and one `worker`. Scale-out is not supported.
- Measured locally on a 2 vCPU / 4 GB VM, idle: about 263 MiB for the app, 92 MiB for the worker,
  34 MiB for PostgreSQL and 6 MiB for Redis. The images are about 0.75 GB and 1.16 GB (arm64), and the
  worker downloads about 311 MB of vanilla resource packs from Mojang once. These are not VPS or load
  numbers.
- The instance has its own trust root. Back it up offline; losing it means linking every server again.

## Known limitations

- **A production self-host instance does not go live before the public release.** A production engine
  refuses plugin releases that are only built and checked locally ("local-unverified") and needs an
  imported, verified release, and no verified release is published yet.
- **Cloud-only features are not part of self-hosting:** the content store, AI credits and hosted
  workspaces.
- **No released images or install command.** You build from the tree.

## Where the core repository lives

The core repository pages go live with the source publication; until then the links to
`github.com/theatronmc/theatron` on these pages may not resolve. Nothing here depends on a URL that is
not yet public: you work from a checkout of the source.

## Where to go next

1. [Install](/self-hosting/install/) the stack.
2. Review the [configuration](/self-hosting/configuration/), especially object storage.
3. [Link a Minecraft server](/self-hosting/linking-servers/).
4. Learn the [operations](/self-hosting/operations/): backup, upgrade, trust, health.

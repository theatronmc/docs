---
title: Configuration
description: The settings an operator must get right, and where the full key reference is.
---

Settings live in `deploy/.env`. The template, `deploy/.env.example`, documents every key, and
`deploy/README.md` in the [core repository](https://github.com/theatronmc/theatron) has the full
reference (the core repository pages go live with the source publication). This page covers what is easy to get wrong.

## Required

| Key | Why |
|---|---|
| `THEATRON_PUBLIC_URL` | The origin your proxy serves. Setup links, mail links and the Minecraft link code use it. |
| `S3_ENDPOINT`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`, `S3_BUCKET` | The engine will not start in production without them. |
| `S3_REGION`, `S3_PUBLIC_URL_BASE` | Required, with `S3_BUCKET`, for uploads: they are refused without them. |
| `RESOURCE_PACK_S3_*` (bucket, region, endpoint, keys, public URL base) | Where the worker writes packs, and the base URL Minecraft downloads them from (a path is allowed, trailing slashes are stripped). |

SMTP and the MCP secret are optional for a self-hosted instance. Without SMTP, accounts work and nothing
is emailed.

## Object storage

You provide an S3-compatible service. It must give you:

- a **pack bucket that Minecraft clients can read without credentials**, served at
  `RESOURCE_PACK_S3_PUBLIC_URL_BASE`;
- a **public asset bucket** (`S3_BUCKET`), served at `S3_PUBLIC_URL_BASE`, with a **CORS rule allowing
  `PUT` from your panel origin**, because the panel uploads some files with presigned URLs;
- a **separate private bucket** (`S3_PRIVATE_BUCKET`, public access blocked) for extension binaries;
- an endpoint your **Minecraft servers can reach**, since they download plugin modules, providers and
  extensions through presigned URLs on it.

`THEATRON_VERSION` must be set for every `docker compose` command; the template has a default.

Set `S3_FORCE_PATH_STYLE` and `RESOURCE_PACK_S3_FORCE_PATH_STYLE` to `true` for MinIO, SeaweedFS and most
self-hosted gateways. `deploy/compose.test.yaml` bundles an S3 emulator with public credentials for
tests: do not use it on a real instance.

## Proxy, ports and HTTPS

- The app is published on `127.0.0.1:3000` (`THEATRON_BIND`, `THEATRON_PORT`). PostgreSQL and Redis publish
  nothing.
- `TRUST_PROXY=1` (default) believes one proxy hop on `X-Forwarded-*`, which fits a proxy on the same
  host. Set it to `false` if nothing is in front of the app, for example when you set
  `THEATRON_BIND=0.0.0.0`; otherwise any client can spoof its address.
- The proxy is yours. Theatron ships no proxy and no example configuration.
- http or https is your choice. https is recommended; over http, server tokens and traffic travel in
  clear. The integrity of downloads does not depend on the transport: they are checked against
  SHA-256 pins signed under your instance's trust root.

## Worker

`RESOURCE_PACK_WORKER_CONCURRENCY` sets parallel builds. Empty means as many as the container's memory
limit allows at peak, or 2 without a limit.

## Local gestures

A self-hosted engine accepts gesture clips you author yourself. They are dropped into
`plugins/Theatron/gestures/local/` on the Paper server; see
[Authoring gesture clips](/authoring/gesture-clips/). The engine's `config.yml` has three keys under
`gesture.local`. A `config.local.yml` replaces `config.yml` whole, and a file without these keys gets
the defaults.

| Key | Default | Allowed | Meaning |
|---|---|---|---|
| `enabled` | `true` | `true` or `false` | Accept local gesture bundles. With `false` the routes answer 404 and packs carry no local clip. |
| `maxBundleBytes` | `8388608` | 1 to `8388608` | The largest bundle read, in bytes. 8 MiB is the validator's own ceiling, so you can only lower it. A larger bundle is refused with `size_limit`. |
| `validationTimeoutMs` | `10000` | 1000 to 60000 | How long checking one bundle may take. A slower one gets `processing_timeout`, is not stored, and is uploaded again. |

A value out of range stops the engine at boot and names the key.

## Sandbox

A local clip is a file an operator supplies, and the engine parses and compiles it. It is compiled
in an OS sandbox when the host has one, and what happens without one depends on `instance.workspaces`.

- **Single workspace.** If `bwrap` is present, it is used. Otherwise the clip is compiled in a
  bounded child process (CPU time, written-file and open-file limits, no engine environment) and the worker
  logs a warning once. The risk is real but small: it is similar to installing a plugin jar from a
  source you chose, and much smaller, since the clip is data checked by a strict validator rather
  than code you run.
- **Multi workspace.** The sandbox is mandatory. Without a working one, local clips are refused
  with `sandbox_unavailable` and are never compiled unsandboxed. They are kept, and go through once a
  worker with the sandbox is up.

The sandbox is `/usr/bin/bwrap` (bubblewrap) with every namespace unshared, the system read-only
and no environment. The engine finds out whether it works by running it, so what counts is that the
host or container running the engine or the pack worker has a working `/usr/bin/bwrap` and can
create user namespaces.

Under Docker, user namespaces are blocked by the default seccomp profile. To use `bwrap` in a
container, run it with a seccomp profile that allows user namespaces (`--security-opt
seccomp=<profile.json>`, or `security_opt` in Compose). Check the result by watching for the
worker's `resource_pack.gesture_sandbox_missing` warning, or for `sandbox_unavailable` on a
multi-workspace instance.

The separate `gesture.sandbox` key is `false` by default. It turns the sandbox on for every pack,
not only those with a local clip; the first-party sources are committed, so it is not needed for
them.

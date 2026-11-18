---
title: Operations
description: Backup and restore, upgrades, instance trust, health checks and troubleshooting.
---

The authoritative runbook is `deploy/README.md` in the
[core repository](https://github.com/theatronmc/theatron). This page summarises it. Run commands from
`deploy/`.

## Health

- `GET /api/health/live`: `200` while the process serves.
- `GET /api/health/ready`: a list of checks. `503` when a required one fails: `database`, `schema`,
  `redis`, and the storage checks on the asset, private and pack buckets. `degraded` (still `200`) when
  only an optional check fails: `worker`, `worker:vanilla-packs`, `extensions:first-party`. The reason is
  in the app log, not in the response.

With no available worker, pending resource-pack builds show `PACK_WORKER_UNAVAILABLE` and run by
themselves once a worker is up. Compose does not restart an unhealthy worker: `docker compose restart worker`.

## Backup

Back up, before every upgrade:

1. The database: `docker compose exec -T postgres pg_dump -U theatron -Fc theatron > theatron.dump`
2. Every object-storage bucket, with your provider's tools.
3. `.env` and `secrets/`.
4. `trust/root` offline, and `trust/signing`.

## Restore

On a fresh host with the tree, images, `.env`, `secrets/`, `trust/` and buckets in place:

```sh
docker compose up -d postgres
docker compose exec -T postgres pg_restore -U theatron -d theatron < theatron.dump
docker compose --profile tools run --rm trust verify --dir /run/theatron/trust
docker compose up -d
```

`trust verify` checks the root, the certificate, the `current` link and file permissions, and lists every
problem. Restore before the app or migration job has started.

## Upgrade

Take a backup, update the tree, set `THEATRON_VCS_REF` in `.env` to the new commit, then:

```sh
docker compose build
docker compose up -d
```

The migration job runs to completion before the new app and worker start. Check `docker compose ps` and the
readiness endpoint. The tree ships no downgrade: to go back, restore the backup with the older tree.

## Instance trust

```sh
docker compose --profile tools run --rm trust show   --dir /run/theatron/trust
docker compose --profile tools run --rm trust verify --dir /run/theatron/trust
docker compose --profile tools run --rm trust rotate --dir /run/theatron/trust
```

- The root's private key stays in `trust/root` and is mounted only by the `trust` service, which has no
  network. The app uses a signing certificate from `trust/signing`, valid 180 days.
- `rotate` needs the root back on the host. Restart the app afterwards; linked servers need nothing.
- Rotate before expiry. The app warns 30 days out, stops signing 7 days out and will not boot in its last
  7 days.
- If the root is lost, create a new one with `trust init` after moving the old directory away, and link
  every server again with `/theatron link <code> confirm`.

## Troubleshooting

- **Setup link points to the wrong place.** It is built from `THEATRON_PUBLIC_URL`; fix it and recreate.
- **Port 3000 unreachable from another machine.** The default bind is `127.0.0.1`; use your proxy.
- **Ready is `unavailable`.** Find the failing check. A `storage:*` check means the endpoint, keys or bucket
  name are wrong, or the bucket is unreachable.
- **Builds wait with `PACK_WORKER_UNAVAILABLE`.** Check `docker compose ps worker` and its logs. On a fresh
  volume it is downloading the vanilla packs from Mojang; it needs outbound HTTPS, and verifies each
  download.
- **Minecraft cannot fetch the pack.** Open an object under `RESOURCE_PACK_S3_PUBLIC_URL_BASE` from outside
  your network: the bucket must be readable without credentials and the address reachable by players.
- **A server reports a trust root mismatch.** It was linked under another root. Link it again with `confirm`.
- **Extension or module downloads fail.** The server downloads from presigned URLs on `S3_ENDPOINT`, which
  must be reachable from the Minecraft host.
- **A server cannot link.** Your proxy must pass WebSocket upgrades on `/gateway`.

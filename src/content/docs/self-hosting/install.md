---
title: Install
description: Build the images from the source tree and start the Compose stack.
---

:::caution[Availability]
There is no release or published image. You build the images from a checkout of the
[core repository](https://github.com/theatronmc/theatron). The full, authoritative guide is
`deploy/README.md` in that checkout. The core repository pages go live with the source publication;
until then the link may not resolve.
:::

You need Docker with the Compose plugin, `openssl`, a POSIX shell, a git checkout of the core, an
S3-compatible storage service and, recommended, a TLS reverse proxy. All commands run in the checkout's `deploy/`
directory.

The core repository pages go live with the source publication; until then the link above may not resolve.

## 1. Prepare the instance

```sh
./init.sh
```

This writes `.env` from the template with generated secrets and the checkout's commit, and creates
`secrets/` with the session signing keys. Its last step creates the trust files and needs the image, so
on a fresh checkout the first run stops there. That is expected. It never overwrites an existing file.

## 2. Edit `.env`

Set `THEATRON_PUBLIC_URL` (the origin your proxy serves) and the object-storage values. See
[Configuration](/self-hosting/configuration/).

## 3. Build the images, then finish the trust files

```sh
docker compose build
./init.sh
```

The first build is slow: it compiles the panel, the engine, the resource-pack compiler and the
first-party extensions.

## 4. Back up the trust root

Copy `trust/root` somewhere offline now (a password manager, an encrypted drive). Every server you link
will trust this root. See [Operations](/self-hosting/operations/#instance-trust).

## 5. Start the stack

```sh
docker compose up -d
docker compose ps
```

The migration job runs first and exits; then the app and worker start. The first worker start downloads
the vanilla resource packs (about 311 MB, once; under 1 MB is kept), and builds wait until that finishes.

## 6. Put a reverse proxy in front

The app listens on `127.0.0.1:3000` by default. A TLS proxy is recommended, not required. Point it at the app, pass WebSocket upgrades on
`/gateway`, and make sure it serves the origin you set as `THEATRON_PUBLIC_URL`. Then check:

```sh
curl -s http://127.0.0.1:3000/api/health/ready
```

## 7. Create the first operator

```sh
docker compose --profile tools run --rm tools admin setup
```

The link is built from `THEATRON_PUBLIC_URL`, so whatever serves that origin must be up. Open the printed one-time link. Alternatively set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `.env`
before the first start.

Next: [link a Minecraft server](/self-hosting/linking-servers/).

---
title: Run Studio locally
description: Install the requirements, start the Community preview editor and API from the Core repository and sign in to your local Studio workspace.
verifiedAgainst: 99b5ae6
sidebar:
  order: 2
---

This guide starts the editor and the API of the Community preview on your own machine. You do not need a Minecraft server for it.

## Before you start

Use macOS or Linux with:

- Git
- Bun 1.4.2
- Node.js 24
- A running Docker engine with Compose v2 on a local Unix socket

## Start the workspace

Clone the repository, switch to the revision this guide was checked against and start the workspace.

```sh
git clone https://github.com/theatronmc/theatron.git
cd theatron
git switch --detach 99b5ae65097aba4954cd39a77c42dcb2ef2b05f6
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

The `bun run dev` command starts Studio, the API and PostgreSQL. See [local services](/en/self-hosting/configuration/) for their ports.

## Sign in

Open [Studio](http://127.0.0.1:3391/login). Sign in as `owner@example.test` using the password in `.local/owner`. Keep that folder private. It also contains signing material for your workspace. Use sample data only.

If you lose the password, follow [Recover the owner](/en/self-hosting/operations/#recover-the-owner).

## Stop and reopen

Press Ctrl+C to stop the API and Studio. Run `bun run dev:stop` to stop the local services. From the same checkout, `bun run dev` reopens your workspace.

## Next

[Connect a local Paper server](/en/self-hosting/linking-servers/) or [check the ports](/en/self-hosting/configuration/).

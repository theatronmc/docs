---
title: Run Studio locally
description: Start the Community editor and sign in to a local workspace.
verifiedAgainst: 99b5ae6
sidebar:
  order: 2
---

Use macOS or Linux with Git, Bun 1.4.2, Node.js 24 and a running Docker engine with Compose v2 on a local Unix socket.

```sh
git clone https://github.com/theatronmc/theatron.git
cd theatron
git switch --detach 99b5ae65097aba4954cd39a77c42dcb2ef2b05f6
bun install --frozen-lockfile --ignore-scripts
bun run dev
```

Open [Studio](http://127.0.0.1:3391/login). Sign in as `owner@example.test` using the password in `.local/owner`. Keep that folder private. It also contains signing material for your workspace.

Press Ctrl+C to stop the API and Studio. Run `bun run dev:stop` to stop the local services. From the same checkout, `bun run dev` reopens your workspace.

Next, [connect a local Paper server](/en/self-hosting/linking-servers/) or [check the ports](/en/self-hosting/configuration/).

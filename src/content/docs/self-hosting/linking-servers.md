---
title: Linking Minecraft servers
description: Build the plugin for your Paper version, supply the providers and link a server to your instance.
---

:::caution[Availability]
No plugin is published for download yet, and a production instance cannot yet distribute the plugin to
your servers: that arrives with the public release. Outside production the plugin is built from source.
:::

## Build the plugin for your lane

The plugin is built per Paper version ("lane") from `apps/plugin` in the
[core repository](https://github.com/theatronmc/theatron):

```sh
cd apps/plugin
./gradlew -Ptarget=paper-26.3 build
```

The kernel jar lands in `build/targets/<target>/libs/theatron-plugin-<target>.jar`, with the lane's
modules beside it. Put the jar in the server's `plugins/` folder. The targets in `targets.json`:

| Lane | JDK |
|---|---|
| `paper-1.21.4`, `1.21.6`, `1.21.7`, `1.21.8`, `1.21.10`, `1.21.11` | 21 |
| `paper-26.1.2`, `26.2`, `26.3` | 25 |

Paper 26.x needs Java 25 to run. Support tiers for the first public release are planned as: 26.2, 26.3
and 1.21.10 certified; 1.21.4 and 1.21.11 supported; 1.21.6, 1.21.8 and 26.1.2 best effort. `paper-1.21.7`
is built today but not planned for that release. No release has been made, so these are plans.

Bedrock players are supported through Geyser and Floodgate on the server (the native Geyser lane and the
lanes reached through ViaVersion). It is enabled per server.

## Providers

Some features need provider plugins. You supply them, with the exact build for your lane:

| Provider | Builds by lane |
|---|---|
| Citizens | 2.0.37 on 1.21.4; 2.0.41-b4138 on 1.21.6 to 1.21.11; 2.0.44-b4263 on 26.x (never b4237) |
| Dynmap | 3.8 on 1.21.x; the 3.9 26.1 dev build on 26.1.2 and 26.2; a build of upstream's `v3.0-community-edition` branch on 26.3 |

Citizens is never downloaded for you. The plugin prefers a provider you installed, reports it as
`certified` (the recommended bytes), `unverified` (different bytes that passed its probe, best effort),
`incompatible` or `missing`, and never replaces your jars. `/theatron status` shows the state and the
exact recommended build. The full table, with the other providers, is in `apps/plugin/README.md`.

## Link the server

1. In the panel, create the server. It shows a link command.
2. Start Paper with the plugin installed.
3. Run the command, preferably from the console:

   ```text
   /theatron link th1_…
   ```

   It needs the `theatron.admin` permission in game. The code is one piece: it carries your instance's
   public URL, a single-use enrollment token and the trust root's fingerprint, so you configure no
   address. The plugin pins that root at the first link. Until you link, it opens no connection.

The command lands in the server log in plain text when typed in game, and the token is single use.

## Re-linking and replacing a root

On a server that is already linked, a code naming another instance or another root is refused until you
repeat it with `confirm`:

```text
/theatron link th1_… confirm
```

The plugin prints both engines and roots when it refuses. You need this after you lose and replace the
instance's trust root. `/theatron unlink` makes the server forget its identity and deletes nothing in the
panel.

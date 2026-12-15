---
title: Troubleshooting
description: Fix a server that does not come online and a published change that does not appear in the game.
sidebar:
  order: 1
---

## The server does not come online after linking

Work through these causes. Each one stops the plugin from reaching Theatron.

- **The server runs Paper.** Spigot and vanilla servers cannot load the plugin. Check your version against the [supported Paper versions](/en/extensions/compatibility/#paper-targets).
- **The plugin is in the `plugins` folder**, and you restarted the server after you added it.
- **You ran the command** in the console, or in the game as an operator.
- **The command is fresh.** A link command works for 15 minutes. Select **New command** in Studio and run the new one.
- **The server can reach the internet.** If your server sits behind a firewall, allow outgoing connections on port 443 to `engine.theatronmc.com`.

If a server that connected before shows as **Offline**, the plugin is not responding. Restart the Minecraft server. Studio updates by itself when the plugin reconnects.

## A published change does not appear

- **Check that you published.** A saved page is a draft. See [drafts and publishing](/en/concepts/drafts-and-publishing/).
- **Check the status.** If **Publish** says **Blocked**, fix the listed problems first. If it says **Restart needed**, restart the Minecraft server.
- **Check delivery.** The history shows whether a publication is waiting, failed or live. Retry a failed delivery from there.
- **Check that the server is online.** An offline server receives the change when it returns.
- **Check the resource pack.** A change with custom textures needs a pack, and players must accept it. Leave the server, join again and accept the pack.
- **Check the node.** A node that your server cannot run yet stays in the draft and cannot be published. See [where nodes come from](/en/concepts/flow/#where-nodes-come-from).

## An extension does not load

This applies if you installed extensions. See [blocked states](/en/extensions/lifecycle-and-threading/#blocked-states) for the reasons and the fixes.

## Still stuck

Ask in the [Theatron Discord](https://discord.gg/theatronmc). Report a security issue privately, as described in the [security policy](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/SECURITY.md).

If you run Theatron on your own machine, read [operations](/en/self-hosting/operations/).

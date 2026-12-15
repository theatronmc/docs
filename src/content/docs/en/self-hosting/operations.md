---
title: Restart and recover
description: Reopen the preview, reset the local owner password and check Paper dependencies.
verifiedAgainst: 99b5ae6
sidebar:
  order: 5
---

## Stop and restart

Type `stop` in the Paper console and wait for shutdown. Press Ctrl+C in the terminal running Studio. Run `bun run dev:stop` from the repository root. Keep the volumes and `.local` directory.

For an editor-only session use `bun run dev`. For a linked server use `bun run dev:packs` and start `bun run paper` in a second terminal. Rebuild the plugin after changing its code. Run `bun run paper:flow` after rebuilding the sample extensions. Changed extension bytes require a new version.

## Recover the owner

Try the password in `.local/owner` first. If you need a replacement, stop the API and Studio. From the same checkout run `bun run owner:recover`. This clears the local owner's lockout and replaces the password file. Restart Studio and sign in again.

If interrupted, preserve `.local/owner.next` privately before retrying. It may contain the new password. Follow the [recovery procedure](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/CONTRIBUTING.md#recover-the-local-owner). Password recovery cannot restore a lost database.

## Check a failed download

Retry `bun run paper:fetch` after a network interruption. If a local file fails verification, move the mismatched file aside before retrying. Keep the checksums in place.

## Next

- [Local services](/en/self-hosting/configuration/) lists the ports and the command that starts each service.
- [Connect Paper](/en/self-hosting/linking-servers/) walks through the setup for a linked local server.
- [Troubleshooting](/en/troubleshooting/) covers a published change that does not appear.

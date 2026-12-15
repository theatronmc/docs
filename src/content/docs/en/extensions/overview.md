---
title: Extensions overview
description: What a Theatron extension is, what it can add to Flow, and how extensions are built, installed and trusted.
sidebar:
  order: 1
---

An extension is a Kotlin library that adds entries to Flow: events, conditions, values, actions and behaviors. Creators then wire those entries in Studio like any built-in node.

Extensions can also bridge Flow to other Minecraft plugins. The [starter template](https://github.com/theatronmc/extension-template) includes an example that calls the LuckPerms API. Read [providers and licensing](/en/extensions/providers-and-licensing/) to declare such a plugin and to check license terms.

## How an extension is built

An extension has two classes:

- The **blueprint** runs only at build time. It describes the extension: its id, its version, the module contracts it uses, and its entries with their fields and ports. Gradle turns this description into `extension.json`.
- The **runtime** is loaded on the server. It registers one executor for each entry the blueprint declared.

The SDK and its Gradle plugin are [Apache-2.0](https://github.com/theatronmc/extension-sdk/blob/main/LICENSE) sources. The Gradle group is `com.apeyron.theatron` and the plugin ID is `com.apeyron.theatron.extension`.

## Build, install, reload

1. [Build a JAR](/en/extensions/quickstart/) for the Paper target your server runs.
2. Copy it to `plugins/Theatron/extensions/local/`.
3. Run `/theatron extensions reload`.

The loader keeps unchanged extensions active and replaces the changed ones. First-party extensions change only at a server restart.

## Trust

Local extensions are not signed and not sandboxed. They run with the rights of any Paper plugin, and they can use the Paper API, other plugins, the file system and the network. Install only builds from sources you trust.

The `theatron:` namespace is reserved for first-party extensions. Choose a namespace of your own.

## Next

- [Build your first extension](/en/extensions/quickstart/)
- [Lifecycle and threading](/en/extensions/lifecycle-and-threading/)
- [Compatibility](/en/extensions/compatibility/)
- [Providers and licensing](/en/extensions/providers-and-licensing/)

---
title: Compatibility
description: Paper targets, the runtime ABI, Java and Kotlin versions, and server requirements an extension must meet to load.
sidebar:
  order: 4
---

An extension loads only when its build matches the server. This page explains what must match.

## Paper targets

A JAR is built for one Paper target. The Theatron plugin supports these targets:

| Target          | Minecraft | Java for the build |
| --------------- | --------- | ------------------ |
| `paper-1.21.4`  | 1.21.4    | 21                 |
| `paper-1.21.6`  | 1.21.6    | 21                 |
| `paper-1.21.7`  | 1.21.7    | 21                 |
| `paper-1.21.8`  | 1.21.8    | 21                 |
| `paper-1.21.10` | 1.21.10   | 21                 |
| `paper-1.21.11` | 1.21.11   | 21                 |
| `paper-26.1.2`  | 26.1.2    | 25                 |
| `paper-26.2`    | 26.2      | 25                 |
| `paper-26.3`    | 26.3      | 25                 |

This list comes from the [plugin targets](https://github.com/theatronmc/theatron/blob/99b5ae65097aba4954cd39a77c42dcb2ef2b05f6/apps/plugin/targets.json) of Core 99b5ae6. The SDK you build against decides which targets exist. When a declared target is not supported, the build fails and lists the supported ones.

`./gradlew build` packages the first listed target. Choose another with `-Ptheatron.target=<target>`. Each target gets its own JAR, `.release.json` and `.catalog.json` in `build/libs/`.

## Runtime ABI

Each SDK release implements one runtime ABI. Theatron loads an extension only when its ABI is exactly the host's ABI. There is no range and no compatibility across ABIs.

If you move to an SDK with another ABI without porting your code, the build stops and says so. After you port, update `theatronAbi`.

## Versions in the template

The template sets every version once, in `gradle.properties`.

| Property          | Meaning                                                                        |
| ----------------- | ------------------------------------------------------------------------------ |
| `theatronVersion` | The Theatron release whose SDK and Gradle plugin the extensions build against. |
| `theatronAbi`     | The runtime ABI that SDK implements.                                           |
| `kotlinVersion`   | The Kotlin compiler. It must be equal to or newer than the host's Kotlin.      |

The Gradle wrapper sets the Gradle version, and it matches Core.

## Server requirements

An extension runs only when the module contracts it names are available. Both template examples name the Flow contract, `theatron:flow`. When the Flow module is not loaded, the examples are refused with `dependency_unresolved`.

Region triggers in a flow need Theatron's Regions module, which needs WorldGuard and WorldEdit. The Flow module itself does not.

The LuckPerms example also needs LuckPerms in its declared range.

## Kotlin

The host ships one Kotlin standard library. The Theatron plugin compiles your code at the language and API version of the host's Kotlin. A newer compiler cannot emit calls that the host library lacks. A compiler older than the host's fails the build.

## What the JAR contains

Only your classes, `extension.json` and `theatron-extension-runtime.json`. Do not bundle the SDK, the module contracts, Gson, the Kotlin standard library, the Paper API or a provider's API. They are compile-only because the server provides them.

## What fails the build

`check`, and therefore `build`, runs `checkTheatronCompatibility`. It fails when:

- the declared ABI differs from the SDK's ABI;
- a declared target is not supported by the SDK;
- the selected target is not one of the module's declared targets.

The build also fails when the blueprint descriptor does not validate, when the extension id does not start with the module's `namespace`, and when your Kotlin is older than the host's.

## Next

- [Build your first extension](/en/extensions/quickstart/) for the build and install steps.
- [Lifecycle and threading](/en/extensions/lifecycle-and-threading/) for what blocks an extension on the server.
- [Providers and licensing](/en/extensions/providers-and-licensing/) for plugins such as LuckPerms that an extension calls.

---
title: Build your first extension
description: Build the Kotlin starter into a JAR, install it on a Paper server and check that Theatron loads it.
sidebar:
  order: 2
---

The [extension template](https://github.com/theatronmc/extension-template) holds two independent examples. The `basic` module registers a join event with a typed player output, and a greeting action with an editable text input. The `luckperms` module registers a condition and an action that call the LuckPerms API.

## Before you start

- JDK 21 to run Gradle.
- A Paper server with Theatron linked. See [link Minecraft](/en/getting-started/link-minecraft/).
- The exact Paper version of your server. Run `/version` in the console if you are not sure.

## Build

Download or clone the template. In the folder with `gradlew`, run:

```sh
./gradlew build -Ptheatron.target=paper-1.21.4
```

Replace `paper-1.21.4` with the target for your server. See [Paper targets](/en/extensions/compatibility/#paper-targets). The wrapper downloads the Theatron SDK and its Gradle plugin from the public Maven repository.

Each module writes a thin JAR, a release envelope and a catalog entry to `build/libs/`. The target is part of every file name. The envelope records the target, the manifest and artifact digests, the publisher namespace and the source revision.

## Install

1. Copy the JAR for your target to `plugins/Theatron/extensions/local/`.
2. Run `/theatron extensions reload`.
3. Run `/theatron extensions <id>` with the extension id to see its state.

The LuckPerms example needs LuckPerms in the range `5.4..<6`.

## Use it in Flow

For the `basic` module, wire **When a player joins** to **Greet** and **Player name** to **Player name**. Set the greeting text, publish, then rejoin the server. The chat message contains your name.

## Make it yours

Rename the example before you publish anything.

| Piece               | Where to change it                                                                 |
| ------------------- | ---------------------------------------------------------------------------------- |
| Publisher namespace | `namespace` in the root build file, and the prefix of every extension and entry ID |
| Kotlin package      | Source files and directories, and the `blueprint` class name in each module        |
| Artifact names      | `artifactName` in each module's build file                                         |
| Modules             | Module directories and `include(...)` in `settings.gradle.kts`                     |

## Build with an AI assistant

Open the folder that holds `gradlew` in your coding assistant and describe the behavior you want in your own language. The template includes [instructions for assistants](https://github.com/theatronmc/extension-template/blob/main/AGENTS.md).

## Check every target

List the targets and build each one:

```sh
./gradlew -q printTheatronTargets | while IFS= read -r target; do
  ./gradlew build "-Ptheatron.target=$target" || exit
done
```

Then confirm that the compatibility check catches an ABI mismatch. This command must fail:

```sh
./gradlew checkTheatronCompatibility -PtheatronAbi=6
```

## Next

Read [lifecycle and threading](/en/extensions/lifecycle-and-threading/) before you add listeners, scheduled work or calls to other plugins.

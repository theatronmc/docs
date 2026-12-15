---
title: Providers and licensing
description: Call another Paper plugin from an extension, declare it as a provider, handle a missing one and respect license terms.
sidebar:
  order: 5
verifiedAgainst: 99b5ae6
---

A provider is another Paper plugin whose API an extension calls directly. The template's `luckperms/` module is an example. Nothing in Theatron depends on LuckPerms.

## Declare a provider

Add two things to the module's `build.gradle.kts`:

```kotlin
dependencies {
    compileOnly("net.luckperms:api:5.4")
}

theatron {
    extension {
        paper {
            dependency("LuckPerms", "5.4..<6")
        }
    }
}
```

- `compileOnly` gives the compiler the API without packaging it. The provider plugin supplies its classes on the server.
- `dependency(plugin, range)` names the plugin as Paper knows it, which is its `name` in `plugin.yml` or `paper-plugin.yml` (compared ignoring case), and the versions the extension accepts.

| Range        | Accepts                      |
| ------------ | ---------------------------- |
| (omitted)    | Any version.                 |
| `5.4..`      | 5.4 or newer.                |
| `5.4..<6`    | 5.4 up to, not including, 6. |
| `5.4..<=5.9` | 5.4 up to and including 5.9. |

Versions are dotted numbers with one to four components, and a missing component counts as zero. Declarations land in `extension.json` as `providers`: at most 16, one per plugin.

Your extension sees the host API and the classes of the plugins it declares and that resolved. Other plugins' classes are invisible to it, so declare every plugin you call.

## Missing or incompatible providers

Theatron resolves providers when it activates the extension, after every plugin has enabled:

- A plugin that is missing or disabled blocks the extension as `provider_missing`.
- A version outside the range, or one Theatron cannot read, blocks it as `provider_incompatible`.

Only the extensions that declare the plugin are blocked. The rest of the server and the other extensions run. Graphs that use a blocked extension are skipped and reported in Flow Check. Install or update the plugin, then run `/theatron extensions reload` for local extensions to try again.

Write `initialize` so that it fails loudly when the API is unusable, as `LuckPermsProvider.get()` does, and does not leave entries that silently do nothing.

## What the examples do to a server

| Entry                  | Effect on the server                                                                                                                                  |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Player joins (example) | Listens for player joins. Changes nothing.                                                                                                            |
| Greet the player       | Sends the player a chat message.                                                                                                                      |
| Player is in group     | Reads LuckPerms group membership. Changes nothing.                                                                                                    |
| Add player to group    | Adds the player to a LuckPerms group. A group can carry any permission, including administrative ones, so a graph that uses this node can grant them. |

Keep a table like this in your own extension's README so operators know what they install.

## Never bundle third-party jars

Keep every provider API `compileOnly`. Bundling another plugin's API into your jar loads a second copy of its classes, breaks at runtime when versions differ, and can break the license of the API. The Theatron jar rules also refuse duplicated SDK, Kotlin and Gson classes.

## Licensing

- The template is MIT licensed, and your extension can use any license you choose.
- The LuckPerms API (`net.luckperms:api`) is MIT licensed. Compiling against it does not put its code in your jar.
- Check the license of any plugin API before you depend on it. Some restrict how it may be used or redistributed. `compileOnly` avoids redistributing it, but the terms of use still apply to your extension.

## Related

- [Lifecycle and threading](/en/extensions/lifecycle-and-threading/)
- [Compatibility](/en/extensions/compatibility/)

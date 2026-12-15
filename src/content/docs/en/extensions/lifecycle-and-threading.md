---
title: Lifecycle and threading
description: How Theatron loads, activates, reloads and stops an extension, which thread runs your code, and what blocks an extension.
sidebar:
  order: 3
---

Extension code runs inside the Paper process with the same rights as any plugin. Theatron checks a JAR's structure, ABI, targets and declared providers before it loads. It does not limit what the code does.

## On the server

1. **Load.** Theatron reads the JAR, checks the runtime descriptor and the ABI, validates the manifest, checks that the server target is listed, and resolves the declared provider plugins. A JAR that fails is refused with a console line.
2. **`register(entries)`.** Register one executor for each entry that the blueprint declared, with the same ids and families, and nothing more. Do not start tasks, add listeners or call other plugins here.
3. **`initialize(context)`.** Optional. Theatron calls it when the extension is activated, after every plugin has enabled and every declared provider has resolved. Acquire what belongs to the extension as a whole here: another plugin's API, listeners and scheduled tasks.
4. **Run.** Graphs run and call your executors.
5. **`shutdown(context)`.** Optional. Theatron calls it when it deactivates the extension, for example on plugin disable, removal, replacement on reload, provider disable, or a failed `initialize`. Release everything `initialize` acquired, and tolerate partial initialization.

`context.logger` logs under the Theatron logger, with the extension id as a prefix.

## Hook budget

`initialize` and `shutdown` run on the server thread with a budget of 5 seconds each. Theatron cannot interrupt a hook. It detects an overrun after the hook returns, and until then the server thread is blocked. Keep hooks short. Do I/O through the other plugin's asynchronous API, or in a task that you start and later cancel.

An `initialize` that throws or overruns blocks the extension as `activation_failed`.

## Threads

- Graphs run on the server thread. Call module contracts, `context.contracts.require(...)`, on that thread. They refuse other threads.
- Declare conditions and values as `pure`. They must not change anything and should return quickly.
- Actions and behaviors are `suspend` functions. Never block the server thread. Use `context.awaitCompletion(future)` for a `CompletionStage` and `context.pauseTicks(n)` for delays. Both resume on the server thread.
- If a graph is retired while an action waits, only the wait is cancelled. An operation that another plugin already accepted may still finish.
- An event executor subscribes and returns an `AutoCloseable`. Theatron closes it when the graph stops.

## Reload

`/theatron extensions reload` rescans `plugins/Theatron/extensions/local/`. It keeps active extensions whose JARs and dependencies are unchanged. It deactivates the affected extensions in reverse dependency order, loads the replacements and retries blocked extensions. Each replaced class loader has its own static state.

## Blocked states

`/theatron extensions` lists each extension as `active` or `blocked` with a reason.

| Reason                  | Meaning                                                                |
| ----------------------- | ---------------------------------------------------------------------- |
| `provider_missing`      | A declared provider plugin is not installed or is disabled.            |
| `provider_incompatible` | The provider version is outside the declared range, or cannot be read. |
| `activation_failed`     | `initialize` threw or overran its budget.                              |

A blocked extension, and every extension that depends on it, does not load. The others keep running. Graphs that use a blocked extension are skipped and reported. `/theatron extensions reload` retries a blocked local extension. If a provider plugin is disabled at runtime, the extension's graphs stop, its `shutdown` runs, and it shows as `provider_missing`.

JARs that fail the load checks are listed as `refused` with a reason, such as a duplicate id or an id that belongs to a first-party extension.

## Next

- [Providers and licensing](/en/extensions/providers-and-licensing/) for how to declare a provider plugin and handle a missing one.
- [Compatibility](/en/extensions/compatibility/) for the ABI and Paper targets that must match.
- [Troubleshooting](/en/troubleshooting/#an-extension-does-not-load) when an extension does not load.

---
title: Authoring gesture clips
description: Make your own gesture clip in Blockbench, check it, and load it on a self-hosted server.
---

A self-hosted server can play gesture clips you author yourself, next to Theatron's own. This page takes you from the template to a clip your NPCs
play. Yours are local: they stay on your server.

## What a clip is

A clip is one animation of the Theatron humanoid rig: a pose over time that an NPC plays when a
flow or a conversation asks for it. You ship it as a **bundle**, one `.zip` that holds:

- `<name>.bbmodel`: the template's rig with exactly one animation added;
- `manifest.json`: who made the clip and under what licence;
- the local PNG the model references (`skin.png` in the template), which Blockbench only uses to
  display the model.

One clip per bundle. Its id is `local:<name>` and must match `^local:[a-z0-9_]{1,32}$`. The
`theatron:` namespace belongs to Central and is refused. You declare the id in the animation's
`theatron.clipId`.

A clip lasts up to 60 seconds, with at most 2048 keyframes and 64 markers. Keyframes are linear.
Markers are closed `sound` and `particle` records; commands, callbacks, expressions and Molang are
not accepted.

## Get the template

The template is `packages/gesture-compiler/templates/theatron-humanoid-v1/` in the
[core repository](https://github.com/theatronmc/theatron) (the core repository pages go live with the
source publication). It is licensed CC0. It holds:

- `template.bbmodel`: the canonical rig;
- `skin.png`: a flat-colour placeholder skin;
- `manifest.json`: a licence manifest to fill in;
- `AUTHORING.md`: the full authoring guide, including the rig contract.

It holds no clip. Copy the directory to `my-clip/`, rename `template.bbmodel` to `<name>.bbmodel`
and keep `skin.png`.

`packages/gesture-compiler/examples/talk/` is the worked example, also CC0: the template with one
looping clip, `local:talk`, and a `schemaVersion` 2 manifest. Open `talk.bbmodel` next to the guide
to see a finished clip, and package it like your own.

## The Blockbench workflow

Open the model in [Blockbench](https://www.blockbench.net/) and add one animation. Name it after the
clip id and fill its `theatron` metadata:

| Field | Meaning |
|---|---|
| `clipId` | The `local:<name>` id. |
| `mask` | The bones the clip drives. |
| `loopStart`, `loopEnd` | The looping range in seconds, inside the clip. |
| `blendIn`, `blendOut` | Blend hints, 0 to 5 seconds. |
| `markers` | `sound` and `particle` records; `[]` for none. |

Author the animation only. Keep every `theatron` metadata field, bone, parent, pivot and cube of the
template as it is. A pack carries one rig, so a bundle whose rig differs from the template's is
refused with `rig_mismatch`, even if it compiles on its own.

Four axis notes save most of the debugging:

- **Stored -X is forward.** A limb swings forward on negative X. The torso and head lean forward
  on positive X.
- **Blockbench negates rotation X and Y, and position X, when it loads an animation.** Values you
  tuned in the viewport must be negated on those axes before you write them back.
- **The profile's `forward: +z` is Bedrock authoring space, not the pose direction.** The compiler
  turns the geometry half a circle into Java space. A pose authored against `+z` compiles clean and
  plays backwards, so check the direction against a played result, never against the metadata.
- **Sideways aim on a raised upper arm goes on Y.** Once the arm is raised forward on X, a rotation
  on Z barely moves it.

Translation is the exception to the rotation rules: a `position` key toward +Z moves the model
toward its visible front. Do not tune a pose to its exact geometric limit (hands that meet with no
overlap, a body resting exactly on y=0), because scale and quantisation are applied on top.

Assets made in Blender, Maya or another tool must be retargeted onto this template and inspected in
Blockbench. FBX and glTF are not imported.

## The manifest and licence fields

Edit `manifest.json`. Every field is required, except `label`, which needs `schemaVersion` 2:

```json
{
  "schemaVersion": 1,
  "creator": "Your name or studio",
  "source": "How the clip was made",
  "licence": "CC0-1.0",
  "redistributionRights": true,
  "publicPackAcknowledged": true
}
```

| Field | Rule |
|---|---|
| `schemaVersion` | `1`, or `2` to use `label`. |
| `creator` | Who made the clip. |
| `source` | How it was made. |
| `licence` | The licence the bundle is under. |
| `redistributionRights` | Exactly `true`. |
| `publicPackAcknowledged` | Exactly `true`. |
| `label` | Optional, `schemaVersion` 2 only. A display name of at most 40 characters, no control or formatting characters. A `label` in a version 1 manifest is refused. |

A resource pack is public, so the clip you ship becomes public with it. You must hold the rights to
everything in the bundle: author the animation and any texture yourself, or take them from a source
whose licence lets you redistribute them. Do not use Mojang's default skins.

## Zip it and check it

From the root of the core repository, package the directory. The command leaves out `AUTHORING.md`
and never overwrites an existing file:

```sh
bun packages/gesture-compiler/src/bundle-cli.ts ./my-clip --out ./my-clip.zip
```

Then run the validator CLI, the same check the engine runs when it receives your bundle:

```sh
bun packages/gesture-compiler/src/validate-cli.ts ./my-clip.zip
```

It prints one JSON line. `"ok": true` means the bundle is accepted. Otherwise `reason` says why (see
[Troubleshooting](#troubleshooting)) and `diagnostics` says what to fix. It exits 0 for an accepted
and a refused bundle alike; exit 1 is a fault on your machine, not a verdict on the bundle, and bad usage exits 2.

## Drop it in and reload

Copy the `.zip` into the Paper server's data folder:

```
plugins/Theatron/gestures/local/
```

Then, in the console or in game as an operator:

```
/theatron gestures reload
```

The plugin reads the `.zip` files in the folder (at most 16, 8 MiB each) when the server links and
on every reload, sends the list to your engine, then uploads the bundles the engine asks for. `/theatron gestures`
lists each file with its state, clip id, label, reason and first diagnostic. A bad bundle never
stops the rest: it is skipped and the others are used. A bundle without a final verdict is sent again by the next
reload.

Local clips belong to the server whose plugin sent them. Delete a file and reload to remove its clip.

## Publish to rebuild the pack

Once the engine accepts a bundle, the clip appears in the panel's gesture picker, under "Local
gestures" with a Local badge (the Theatron clips are under "Theatron gestures"). Accepting it does
not change what players have: the pack only changes when you publish the server again, and the panel
shows a notice that the server's local gestures changed, asking you to publish again. After the
publish, NPCs can play the clip in game from flows.

Dialogues play no gesture by themselves. To make an NPC gesture during a dialogue, add an explicit
gesture node.

Compilation runs in a sandbox when the host has one; see
[Sandbox](/self-hosting/configuration/#sandbox) for what that means on your instance.

A shipped node that plays a local clip missing from the pack blocks publication with
`gesture.local-clip-unavailable`. Add the bundle back, or pick another gesture.

## Troubleshooting

A refused bundle carries one of these reasons. `/theatron gestures` shows it next to the file.

| Reason | What it means | Fix |
|---|---|---|
| `invalid_bundle` | The archive, the model or the manifest failed a check. The diagnostics name the cause. | Read the first diagnostic. Common causes: no `manifest.json`, `redistributionRights` or `publicPackAcknowledged` not `true`, a `label` in a version 1 manifest, a file that is not a `.bbmodel` or a lowercase `.png`. |
| `clip_count` | The bundle does not hold exactly one clip. | Keep one animation in the model. |
| `clip_namespace` | The clip id does not match `^local:[a-z0-9_]{1,32}$`. | Set `theatron.clipId` to `local:` plus lowercase letters, digits and underscores. `theatron:` ids are refused. |
| `rig_mismatch` | The rig is not the template's. | Start again from the template and change the animation only. |
| `duplicate_id` | Another bundle already uses this clip id. The one listed first wins. | Give each clip its own id, or remove the duplicate file. |
| `size_limit` | The archive is larger than `gesture.local.maxBundleBytes` (8 MiB at most). | Drop unused files and keep the skin small. |
| `over_limit` | The bundle is valid but the pack is full. `/theatron gestures` reports it for the 17th bundle onward; the panel picker and the review before publishing show it too. | See [the 16-clip limit](#the-16-clip-limit). |
| `sandbox_unavailable` | This is a multi-workspace instance and the API has no sandbox, so local clips are refused and never compiled unsandboxed. Nothing is stored. | Set up the sandbox; see [Sandbox](/self-hosting/configuration/#sandbox). The plugin uploads the bundle again on a later reload or link. |
| `processing_timeout` | Checking the bundle took longer than `gesture.local.validationTimeoutMs`. | Nothing is stored, and the plugin uploads the bundle again by itself. If it keeps happening, simplify the clip or raise the timeout. |

When a check gives no verdict at all (the validator crashed or the engine could not reach it), the
bundle stays `missing` and is retried automatically on the next link or reload.

The review before publishing can also warn with `gesture.local-shadowed`: a local clip whose short
name equals a Theatron clip's. The Theatron clip wins the name for `/theatron emote`; rename your
clip to use it there.

## The 16-clip limit

A pack holds at most 16 gesture clips. Theatron's catalog clips, when your engine build carries them, come first and are never dropped.
Local clips fill the remaining slots in clip-id order. A local clip that does not fit is refused
with `over_limit`: the panel's clip list marks it unavailable, and the review before publishing
warns you.

## Not available on Apeyron Cloud

Local gestures are a self-hosting feature. The routes do not exist on Apeyron Cloud, so the plugin
reports "This engine does not accept local gestures" in `/theatron gestures` and stops uploading for
that session. The same happens on a self-hosted engine with `gesture.local.enabled` set to `false`.

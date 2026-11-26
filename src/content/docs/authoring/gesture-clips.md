---
title: Authoring gesture clips
description: Make your own gesture clip in Blockbench, check it, and load it on a self-hosted server.
---

A self-hosted server can play gesture clips you author yourself, next to Theatron's own, which
come from Central with Spark or Pro. This page takes you from the template to a clip your NPCs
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
| `label` | Optional, `schemaVersion` 2 only. A display name of at most 40 characters, no control characters. A `label` in a version 1 manifest is refused. |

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
and a refused bundle alike; exit 1 is a fault on your machine, not a verdict on the bundle.

## Drop it in and reload

Copy the `.zip` into the Paper server's data folder:

```
plugins/Theatron/gestures/local/
```

Then, in the console or in game as an operator:

```
/theatron gestures reload
```

The plugin reads every `.zip` in the folder and sends the list to your engine, which uploads and
checks the bundles it has not seen. `/theatron gestures` lists each file with its state; a refused
bundle shows the filename, the reason and the first diagnostic. A bad bundle never stops the rest:
it is skipped and the others are used.

Local clips belong to the server whose plugin sent them. Delete a file and reload to remove its clip.

## Publish to rebuild the pack

Accepting a bundle does not change what players have. The pack only changes when you publish the
server again; until then the panel shows the pending-publication notice. After the publish, the clip
appears in the gesture picker under "Local gestures", and NPCs can play it from flows and
conversations.

A shipped node that plays a local clip missing from the pack blocks publication with
`gesture.local-clip-unavailable`. Add the bundle back, or pick another gesture.

## Troubleshooting

A refused bundle carries one of these reasons.

| Reason | What it means | Fix |
|---|---|---|
| `invalid_bundle` | The archive, the model or the manifest failed a check. The diagnostics name the cause. | Read the first diagnostic. Common causes: no `manifest.json`, `redistributionRights` or `publicPackAcknowledged` not `true`, a `label` in a version 1 manifest, a file that is not a `.bbmodel` or a lowercase `.png`. |
| `clip_count` | The bundle does not hold exactly one clip. | Keep one animation in the model. |
| `clip_namespace` | The clip id does not match `^local:[a-z0-9_]{1,32}$`. | Set `theatron.clipId` to `local:` plus lowercase letters, digits and underscores. `theatron:` ids are refused. |
| `rig_mismatch` | The rig is not the template's. | Start again from the template and change the animation only. |
| `duplicate_id` | Another bundle already uses this clip id. The first one, by SHA-256, wins. | Give each clip its own id, or remove the duplicate file. |
| `size_limit` | The archive is larger than `gesture.local.maxBundleBytes` (8 MiB by default). | Drop unused files and keep the skin small. |
| `over_limit` | The bundle is valid but the pack is full (see below). | Remove a clip, or hold fewer Central clips. |
| `processing_timeout` | Checking the bundle took longer than `gesture.local.validationTimeoutMs`. | Simplify the clip: fewer keyframes, fewer markers. |

## The 16-clip limit

A pack holds at most 16 gesture clips. Clips you hold from Central come first and are never dropped.
Local clips fill the remaining slots in clip-id order. A local clip that does not fit is refused
with `over_limit`: the picker shows it as "not in the pack", and the review before publishing warns
you.

## Not available on Theatron Cloud

Local gestures are a self-hosting feature. The routes do not exist on Theatron Cloud, so the plugin
reports "This engine does not accept local gestures" in `/theatron gestures` and stops uploading for
that session. Flows that name a `local:` id are refused there.

# Generating and Retargeting Animations with Python, and Editing Level Sequence Keys

> Summary: Steps for generating and retargeting an AnimSequence with the UEFN editor Python, and the limits when rewriting Level Sequence keys (values that cannot be read, channels that cannot be added, recomputing tangents, dirty flags, key time units).
> Applies to: UEFN v43.00 | Confidence: Partially verified (sections 5-7 are editor records; sections 1-4 are read from procedures and unverified; versions are noted per item)

## Problem / Background
- The player-reference mannequin uses `Fortnite_M_Avg_Player_Skeleton`. An animation made on a skeleton copied into your project does not play as is.
- The Sequencer Python API has values that cannot be read and channels that cannot be added.

## Solution

### 1. Steps to generate a new AnimSequence (Unverified: read from a procedure)
1. Read poses: `AnimPoseExtensions.get_reference_pose` / `get_bone_pose(…, WORLD|LOCAL)`, `get_anim_pose_at_frame` (or `_at_time` if missing, `AnimDataEvalType.RAW`).
2. Create: `AssetTools.create_asset(name, folder, AnimSequence, AnimSequenceFactory())`.
3. With `anim.get_editor_property("controller")`: `open_bracket` → `initialize_model` / `set_frame_rate` / `set_number_of_frames` / `remove_all_bone_tracks` → `add_bone_curve` (or `add_bone_track` if missing) → `set_bone_track_keys` → `close_bracket` → `save_asset`.
- Absorb version differences with `hasattr`. Do not modify the source animation. If an asset with the same name exists, abort unless an overwrite flag is set.

### 2. Retargeting across different skeletons (Unverified: read from a procedure)
- Copy, per bone, the component-space rotation difference from the reference pose. Bones that exist only on the target keep the reference pose; only the pelvis is translated, scaled by the height ratio.
- Watch for case differences in bone names. Fetch the bone hierarchy through MCP and store it as JSON.
- Hand overlap caused by body-shape differences remains.

### 3. Limits of Sequencer operations (Unverified: read from a procedure)
- Key times of a Gameplay Event track cannot be read from Python (use recorded values).
- As of v43.00, there is no command to add a position channel to a section that has only rotation channels. Add an Additive section and clear the non-Z defaults (such as scale 1).
- While the sequencer is open, level values become the preview values. Make the script stop on a precondition check.
- Passing a FrameTime to `add_key` stops the script midway with an error and leaves leftovers. Design the script so a re-run can reuse existing leftovers.
- Without wrapping in `ScopedEditorTransaction`, Ctrl+Z cannot undo the changes.

### 4. Standard procedure (Unverified)
DRY_RUN → backup (dedicated folder) → real run → read-back check.

### 5. After rewriting key values, recompute the tangents (Partially verified (v43.10-v43.12, editor))
- Writing only key values from Python does not recompute tangents even when the tangent mode is Auto; the old tangents remain. The curve overshoots between keys and comes back, the per-frame speed fluctuated by a factor of several, and the bones jittered.
- Re-enter tangents from the difference between neighboring keys, and trace the curve every half frame to check for speed fluctuations.

### 6. A bulk change may not set the dirty flag and so is not saved (Partially verified (v43.10-v43.12, editor))
- Among the many assets changed in bulk, some existing ones did not get a dirty flag when the script changed their values, were not saved, and reverted when the editor was reopened.
- Niagara's `SetEmitterData` also does not mark the asset as changed. Call `modify()` from Python, then save.
- Always check that the saved count equals the changed count, and check file timestamps.

### 7. Pass key times in ticks (1 frame = 800 ticks @ 24000). Passing frame numbers gives 1/800 (Partially verified (v43.12, editor))
- Material-parameter key times passed as frame numbers were treated as ticks, so keys at later frames shrank to 1/800 of their time and were saved near the start. Re-entering with ×800 and reading back confirmed the original key times. In one case the script stopped midway and only values went in while the sequence did not change. Always add a step that reads back and compares times and values numerically before saving.
- Reading the range of a Transform section from Python raises RuntimeError `Section does not have a start frame` for sections without a range. Exclude them with try.
- Saving placed objects while the sequencer is open may store preview values as defaults (Unverified: no actual case seen). Reads also return preview values. After applying changes through Sequencer, close the sequencer before saving and set the quality setting (the switch for things shown at Low / Medium) back to Epic.
- Gameplay Event and Can Blend cannot be touched from Python ([SequencerSessionBehavior](SequencerSessionBehavior.md)). When the parent changes, world-space keys are read as relative (same page).

### Change in v43.00
- v43.00 added Sequencer / IK retargeter / Exec Python toolsets to MCP. Hand-written retargeting and items recorded as "cannot be read from Python" before that may be replaceable with the official tools (Unverified (may have changed since v43)).

## Anti-patterns
- Bulk-changing sequences without a transaction.
- Running a script with the sequencer open and writing preview values back as real values.

## Related
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)

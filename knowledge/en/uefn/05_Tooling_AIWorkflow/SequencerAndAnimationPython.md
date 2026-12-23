# Constraints and procedures when handling Sequencer and animation with Python

> Summary: Cautions when using in-UEFN Python for Sequencer key editing that MCP cannot do, and for generating animations and poses across different skeletons. On v43.00 MCP has Sequencer Toolsets (`animation_toolset.*`) and basic track and key operations can be done there (see "Sequencer editing" in [McpCapabilityMatrix](McpCapabilityMatrix.md)). Check first whether that is enough. An IK Retargeter Toolset was not in the list as of v43.00.
> Applies to: UEFN v43.12 | Confidence: Partially verified (each section carries its own marker; mostly editor observation)

## Problem / Background
- The key times of the Sequencer Gameplay Event track cannot be read from Python.
- There is no command to add a position channel to a section that has only rotation channels.
- If the sequencer is left open, level values become preview values.
- Passing a FrameTime to `add_key` stops midway with an error and leaves the keys already added as debris.
- With skeletons that have the same bone names but different parent-child relations, just swapping the skeleton shifts shoulders and necks. MCP cannot rewrite the skeleton.

## Solution

### Sequencer
- Create a level sequence in Python and hand it to the device (partially verified, v43.00):
  ```python
  # Fragment (`device` is the cinematic sequence device actor)
  import unreal
  at = unreal.AssetToolsHelpers.get_asset_tools()
  seq = at.create_asset("LS_Sample", "/<Proj>/Sequences", unreal.LevelSequence, unreal.LevelSequenceFactoryNew())
  seq.set_playback_end_seconds(3.5)
  device.set_editor_property("sequence", seq)   # device = the actor of a cinematic sequence device
  unreal.EditorAssetLibrary.save_asset(seq.get_path_name())
  ```
  - The Sequence of a cinematic sequence device cannot be chosen with MCP `SetClassicDeviceOption` (the allowed values come back empty). Python `set_editor_property("sequence", ...)` works.
  - At runtime `GetSequenceLength()` returned the length (seconds) set by `set_playback_end_seconds` (3.5 for 3.5 seconds).
  - `EditorAssetLibrary` is an old library and is listed as deprecated in [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md). It is used here in the form that was confirmed in UEFN.
- Standardise the procedure: a trial run that only shows what would change -> back up the target asset -> real run -> read back.
- Wrap the real run in `ScopedEditorTransaction` (without it, Ctrl+Z cannot undo).
- Check the level's precondition values before running, and stop if the sequencer is open and the values are preview values.
- For Event key times that cannot be read, use the values left in the work record.
- When a position channel is needed, add an Additive section and delete default values of unused channels (such as scale 1).
- To prepare for stopping midway, design so that a re-run reuses existing leftover keys (no duplicate additions).

### Extra quirks when writing keys from Python (partially verified, v43.10-v43.12)
- **Pass times as ticks** (at a resolution of 24000, 1 frame = 800 ticks). Passing the time of a material parameter key as frames was treated as ticks, and a large frame number was saved near frame 3. Re-entering with `x800` and reading back confirmed the intended times. There was also a case where a half-written script stopped midway, so only the values went in and the sequence did not change. Read back times and values as numbers and compare before saving.

```python
TICKS_PER_FRAME = 800  # at a resolution of 24000, 1 frame = 800 ticks

def frame_to_tick(frame):
    return frame * TICKS_PER_FRAME
```

- **If you rewrite only the values, recompute the curve tangents too.** Even with the tangent mode on Auto they are not recomputed, and the tangents from the old trajectory remain. The curve overshot and returned between keys, the per-frame speed swung widely, and the bones jittered. Re-enter tangents from the difference of neighbouring keys, and check the speed swing by tracing the curve every half frame.
- **Changing the parent makes world-coordinate keys be read as relative and jump.** After moving an object under a different parent, the world coordinates in the Transform key were read as relative and the object flew far away. Even without keys, the initial value of the transform track can decide the position. Measure by "measuring the offset from the parent in the sequencer".
- **If left open in the sequencer**, the colour and visibility of actors read from Python and saving placed objects pick up that sequence's preview values (unverified: no case of it actually being saved; an operational note). After making changes through Sequencer, close the sequencer before saving. Things shown by quality setting (shown only on Low / Medium) should be returned by setting the quality level back to Epic (the highest). A "pre-check comparing against the placed values" also reads the preview values if a different sequence is open.
- For things Python cannot read (such as Gameplay Event key times) see section 6 of [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md). Visibility-toggle keys can work in the editor but not in a device session (reason unknown). For setups that toggle visibility, make confirmation in a device session part of the definition of done.
- Reading the range of a section with no keys raises an exception (`Section does not have a start frame`). Exclude sections without a range with try when reading.

### Generating animation (do not change the source asset)
```python
# Fragment, unverified (these are not APIs confirmed to exist in UEFN; `asset_tools`, `tracks`, `rate` and `n` are undefined)
anim = asset_tools.create_asset(name, folder, unreal.AnimSequence, unreal.AnimSequenceFactory())
ctrl = anim.get_editor_property("controller")
ctrl.open_bracket("generate")
ctrl.initialize_model(); ctrl.set_frame_rate(rate); ctrl.set_number_of_frames(n)
ctrl.remove_all_bone_tracks()
for bone, keys in tracks.items():
    ctrl.add_bone_curve(bone)          # if missing, add_bone_track (absorb with hasattr)
    ctrl.set_bone_track_keys(bone, keys.pos, keys.rot, keys.scale)
ctrl.close_bracket()
unreal.EditorAssetLibrary.save_asset(anim.get_path_name())
```
- Reading poses: `AnimPoseExtensions.get_reference_pose` / `get_bone_pose(..., WORLD|LOCAL)`, `get_anim_pose_at_frame` (or `_at_time` if absent, `AnimDataEvalType.RAW`). Absorb API differences with `hasattr`.
- Retargeting: for each bone, transfer "the rotation difference in component space from the reference pose". Bones only in the target stay in the reference pose, and only the hips (pelvis) are translated by the height ratio.
- If an asset with the same name exists, stop unless there is an overwrite flag.
- Assuming the rotation axes of bones are unknown, specify poses not by angles but by "point this bone in this direction", and make limbs reach targets with 2-bone IK.

### Working with Verse
- Verse cannot get the position of a hand bone. Measure it with a script and put it in an @editable.
- Note that the position of `GetTransform()` is the centre of the character's capsule.

## Anti-patterns
- Swapping the skeleton of the source animation.
- Rewriting Sequencer without a transaction or backup.
- Reading precondition values with the sequencer left open.

## Related
- [McpCapabilityMatrix](McpCapabilityMatrix.md), [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md), [McpWriteVerification](McpWriteVerification.md)

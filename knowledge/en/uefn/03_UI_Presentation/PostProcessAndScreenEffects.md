# Post process and screen effects (camera-cut flicker, silhouettes, keying parameters in a sequence)

> Summary: Key points for building silhouettes, color changes and screen effects with post process (PP), removing the one-frame flicker at camera cuts, and keying PP parameters in a sequence. PP does not show up in AI-driven image capture, so this page also covers how to check it.
> Applies to: UEFN v43.12 | Confidence: Partially verified (marked per item)

## Problem / Background
- A PP volume (a box) takes effect based on camera position, so on a cut frame where the camera jumps far, the check uses the "previous position".
- With material instance (MI) values, PP parameters are hard to key on a sequence "parameter track".
- The image capture available to AI does not render PP.

## Solution

### 1. One frame of the "original color" shows at a camera cut -> put the effect on the camera's own PostProcess (Partially verified (v43.10, live session only))
- A PP volume works by camera position. On a cut frame where the camera jumps far, it is evaluated at the previous position and fails to apply for one frame. The camera's own (`CineCameraComponent`) Post Process Settings take effect immediately from that camera's image. Use these for cut cameras.
- Supporting measures:
  - Because two sequences can play slightly out of sync, the camera can briefly return to its default position in the level at a moment when neither sequence is driving it. Make the **default position also lie inside the box**.
  - The large difference at the cut frame can cause motion blur. Add an override with Motion Blur Amount 0.
  - Play the effect at the cut destination (color key and so on) a few frames ahead (pre-roll).
- The camera and the main sequence, played by separate sequence devices, drift apart by a few frames. For placing value-copy sequences around the boundary, see 5 in [SequencerSessionBehavior](SequencerSessionBehavior.md).

### 2. Silhouettes (Custom Depth Stencil) are decided by number. Check after duplicating (Partially verified (v43.10, live session only))
- With a PP material that paints only objects whose Custom Depth Stencil equals `SilhouetteStencilIndex` black and everything else red, each zone uses an MI with a different number. When a member of one zone was duplicated and placed in another zone, it kept the original number, was painted red and became invisible (it was not a problem with visibility, position or material). **After duplicating, check the Stencil value.**
- The player itself cannot be given a stencil. With a method that blackens pixels "within a fixed distance of the camera (for example, within 700) and inside an ellipse at the screen center", the floor at the player's feet also met the condition and became a black shadow. It was solved by multiplying in a weight that excludes "floor": pixels whose SceneTexture WorldNormal.Z is at or above 0.75 and whose height is below the camera by a margin or more. Narrow the edge blur. Unverified: only the value readback after the fix; the in-game look was not checked.

### 3. To key PP parameters in a sequence, move them into an MPC (Partially verified (v43.10, editor only))
- Replace the PP material's parameters (strength, period, probability and so on) with collection parameters of a Material Parameter Collection (MPC), then add an MPC track to the sequence and key it. The parent material now references the collection, so MI values no longer take effect. Turning PP on and off is still the PP volume's weight.
- Even for UMG materials, if the MI's static switch (use MPC / do not use MPC) is false, the MPC value is not read and the animation has no effect on screen.
- As of v44.00, there is no API to write an MPC from Verse ([MaterialParametersFromVerse](MaterialParametersFromVerse.md)). Key it on the sequence side.

### 4. PP does not appear in AI image capture. Change how you check (Partially verified (v43.00 to v43.12, editor only))
- `SceneCaptureToolset.Capture` does not render a blendable PP material (the picture is identical even with the effect at 1). The player's base mesh is not rendered either. `AutomationLibrary.take_high_res_screenshot` and the console `HighResShot` produced no image.
- Check by one of: (a) read weights, parameters, priorities and ranges as numbers (PP material statistics, PP volume priority and extent), (b) capture the material alone with `CaptureAssetImage`, (c) rely on human eyes. Right after rebuilding a material the capture can still show the previous version, so wait a few seconds and capture again.
- If the viewport is in "Game View (G key)", the Control Rig spheres and arrows are hidden. Restore with `LevelEditorSubsystem.editor_set_game_view(False)`.
- Repeating captures (about 25 shots) and material rebuilds (about 8 times) in a single editor launch crashed with `D3D12BindlessDescriptors.cpp: Hit D3D12 device limits on descriptors` (reproduced twice). Restart the editor partway.
- In one case, during an off-screen overhead capture in the editor, shader compilation stalled the game thread for several minutes and MCP kept returning `Request timed out`. It recovers once the frames in the log advance. After recovery, re-read what you had edited.

## Anti-patterns
- Deciding the color at a camera cut with the PP volume alone (the raw color shows for one frame at the cut).
- Concluding "it is not working" because PP does not appear in image capture.
- Duplicating members between zones without checking the Stencil number.

## Related
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)

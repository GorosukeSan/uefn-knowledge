# Verifying placement and appearance with MCP image capture

> Summary: How to compare placement and appearance under fixed conditions using `SceneCaptureToolset.CaptureEditorViewport`, view-mode switching and `SceneTools.trace_world`, and write reviews based on facts. Use it to check after building a level through MCP and for requests to improve appearance. Section 6 covers how the scene-capture Toolset (off-screen capture) added in v43.00 behaves. For capturing transparent-background icons see [TransparentIconCapture](TransparentIconCapture.md).
> Applies to: UEFN v44.00 | Confidence: Partially verified (the view-mode values in 2 and the input in 5 were checked by MCP execution on v44.00; the rest are editor and device observations on v43.00-v43.12; each section carries its own marker)

## Problem / Background
- Reading back numbers alone misses wall orientation, clipping and floating above the floor.
- If the camera conditions differ each time, before/after comparison is meaningless.
- It is easy to confuse polygon count or a successful build with a pass on appearance.

## Solution

### 1. Capturing
- `SceneCaptureToolset.CaptureEditorViewport`: with no arguments it uses the current camera (FOV 90 perspective). Passing `captureTransform` captures from any position without moving the viewport. Annotations can overlay a grid and labels.
- In the v44.00 tool definition the arguments are `captureTransform` / `annotations` / `bShowUI` (described as hiding the transform gizmo and selection outlines when false) / `viewportId`; there is no resolution argument. `EditorAppToolset` has no tool named `CaptureViewport`. The captured image had the same size as the viewport (v44.00 MCP execution) -> with a wide viewport, crop after capturing.
- Take three-view equivalents (top, side, front) with the same values and compare before and after changes. A guide for distance is `D ~ R x 1.3` for target radius R. For the top view, align yaw to 0 or the image rotates.
- From directly above you often see only the roof -> also capture from near the entrance.
- Hide reference actors that get in the way with `set_actor_hidden` only while capturing.
- Measure floor height downward with `SceneTools.trace_world`. Before duplicate placement, check that the distance from each point to the floor is the same.

![A small roofless room with a doorway and a pillar and crate inside, captured from the top, the side and the front (doorway side) at the same distance](../../../../assets/uefn/05_Tooling_AIWorkflow/VisualReviewWithMcpCapture/threeview.webp)

*An example with a roofless room. The top view shows where the pillar and crate are, the front view (doorway side) shows the doorway, and the side view shows only a wall -> one direction alone misses things.*

### 2. View modes
- `SetViewportViewMode("VMI_Lit" / "VMI_Unlit" / "VMI_Clay" / "VMI_Wireframe")` and so on. The values are EViewModeIndex names, listed in the tool definition (MCP `describe_tools`). In v44.00 `VMI_Lit_Wireframe` is not in the list and passing it is an error (Verified (v44.00 tool definition, MCP execution)).
- Names and display names do not match: `VMI_Wireframe` is shown as "CSG Wireframe" and `VMI_BrushWireframe` as "Wireframe" (v44.00 tool definition).
- How they look: `VMI_Lit` shows the shape and the inside through shading. `VMI_Unlit` has no shading, so faces of the same colour read as one flat sheet -> do not use it to check shapes. `VMI_Clay` draws the wireframe over white surfaces. `VMI_Wireframe` (display name CSG Wireframe) turns the background black and shows lines through to the back -> the lines get crowded, so get close to the target.
- The v44.00 tool list has no tool that reads the current view mode (show flags do have `GetShowFlag` / `SetShowFlag`) -> always return to `VMI_Lit` when done and restore anything you changed with `SetShowFlag`.

![A small room with a doorway and a pillar and crate inside, captured in four view modes with the same camera values. Top left VMI_Lit, top right VMI_Unlit, bottom left VMI_Clay, bottom right VMI_Wireframe](../../../../assets/uefn/05_Tooling_AIWorkflow/VisualReviewWithMcpCapture/viewmodes.webp)

*Of four captures with the same `captureTransform` and only the view mode changed, only Unlit makes the pillar and crate inside impossible to tell apart (v44.00).*

### 3. What MCP cannot capture
- The editor's scene capture (Capture in SceneCaptureToolset) **does not show 3D UMG signs (the `_entity` of a WBP)** (Partially verified (v43.00 editor)). Check the look of signs with a screenshot of the client during play (5 below). Until captured, mark them "unverified" in the review record.
- `CaptureAssetImage` is a fixed 256px angle and does not support Widget BPs. To get an image of a WBP, pass it to `RenderToolset.RenderAsset` (measured on v43.x; [McpCapabilityMatrix](McpCapabilityMatrix.md), [03_UI_Presentation/UMGAuthoringViaMCP](../03_UI_Presentation/UMGAuthoringViaMCP.md)). Substitute window capture for the UMG designer screen and the like (for the rules see [AutomationToolSecurity](AutomationToolSecurity.md)).
- Other capture means besides "tools that return images" may have been added after v43 (unverified).

### 4. How to write a review
- First confirm "3 things to show and 3 ways you do not want it read" and the viewing distance and device.
- Classify problems into position / shape / connection / density / material / light / camera / UI, and write "what is how, where".
- Separate the record into "what the image shows (fact) / inference / preference / unverified".
- Change one thing at a time and recapture with the same camera values. Lighting does not fix shape.
- Do not read polygon count or build success as a pass on appearance. The final decision is the user's.
- Do not paste images into the record; leave camera values, view mode and results in text (so it can be reproduced).

### 5. Capturing the client during play (Partially verified (v43.00 editor; input on v44.00 MCP))
- After starting a play session through MCP ("play session" in [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)), the Fortnite client's screen can be captured with an OS-level screen capture (a per-window screenshot tool). The text on 3D UMG signs could also be checked this way.
- To get permission in the screen-capture tool, specify the app name `FortniteClient-Win64-Shipping.exe` (`Fortnite` is not found).
- To move the character, use `InputToolset.ApplyInput`. Passing the clientId from `SessionToolset.ListClients` delivers keys to the play session's client (SpaceBar to jump, W to move forward; the position can be checked with `FortPlayerToolset.GetLocalPlayerState`; Partially verified (v44.00 MCP)). For details see "player input" in [McpCapabilityMatrix](McpCapabilityMatrix.md). Up to v43.x, OS-synthesised key input (sending keys to the window) did not reach the client, so we moved the player with Verse `TeleportTo`.
- When capturing from fixed places, moving the player with Verse `TeleportTo` is easier to reproduce. Temporarily place a component for capture that "teleports to each point at fixed intervals and logs", and capture in time with the log. Remove it when done.
- `SceneCaptureToolset.CaptureGameViewport` could not be routed to the client, and `BeaconClientsToolset.ListClients` returned 0 clients (a v43.00 playtest; Partially verified (v43.00 live session)). Capture the in-play screen with the screen capture above.

### 6. How scene capture (off-screen capture) behaves (Partially verified (v43.00 editor))
- `SceneCaptureToolset` captures without moving the viewport. Lit / BaseColor / HDR work, but **ShaderComplexity gives an empty image**. Look at material cost through the numbers from `MaterialToolset.GetStatistics` (instruction counts).
- What is captured is the **game view**. Editor-only displays (the spawner's humanoid hologram, device icons and the like) and 3D UMG signs are not captured. When you need the editor view, switch to viewport capture (`CaptureEditorViewport`) ([TransparentIconCapture](TransparentIconCapture.md)).
- Even when capturing repeatedly with the same camera, clouds and exposure wobble produce **small differences across the whole image**. When comparing change over time (blinking, animation) numerically, crop only the subject's range and compare.
- If the subject is not captured, first suspect it is outside the field of view (the cause of Niagara not being captured was the camera position). Compute the camera position from the target's bounds. A Niagara's bounds can include old particles, so use the actor's position as the reference.
- The loop "make -> place -> capture -> look at numbers" for materials and Niagara could be run with MCP alone. Capturing 4 conditions, dark and light background x near and far, with the same camera values makes it hard to miss differences in how it looks depending on the background.

### 7. Handling vague requests such as "make it top quality" (partially verified, v43.00)
- Do not build from adjectives. Write a spec before building: intent (what, at what distance), **states** (normal, danger, ready and so on, as many as the states to capture), **priority** (close-up texture or far-away visibility), colour meaning, and budget.
- Loop: v1 -> capture (near and far x dark and light; a frame sequence for change over time) -> numeric gate (nothing visible, no change over time, too much blow-out) -> **an evaluator separate from the maker** scores against evaluation items (0-2 points each) and returns fixes as "parameter name and value" -> fix -> compare twice with before/after swapped left and right -> **stop at pass + 3 rounds**.
- The numeric gate alone can stop a state where nothing is visible (for example, the editor had stopped in the background) before evaluation. Applying the evaluator's "parameter name and value" fixes as raised moves things toward a pass. When the comparison result splits by order, the usual cause is that the spec has no priority.
- The evaluator cannot notice a **regression (an element that was in the earlier version disappeared)** without seeing the previous image. The numeric gate should look at how each element appears, not just "something is visible". Give the evaluator the previous image too.
- The evaluator raises new points every time, so decide the stopping condition first. Send the remaining points to human review.
- For things that cannot be imaged through MCP such as UMG, capture the elements as a Surface version of the same node graph and evaluate placement with a composite mock (state that it may look different from the real thing).

### 8. Post-processing and per-quality looks cannot be checked with MCP capture (Partially verified (v43.00-v43.12 editor))
- `SceneCaptureToolset.Capture` does not show blendable post-process materials (the same picture even with weight 1). Post-process exposure also does not match the screen and cannot be used to measure brightness. `AutomationLibrary.take_high_res_screenshot` and the console `HighResShot` produced no image. The player's base mesh also does not appear in scene capture (check animation looks in the animation editor).
- To check post-processing, do one of: (a) read weights, parameters, priority and extent as numbers (material statistics, volume priority and extent), (b) capture the material alone with `CaptureAssetImage`, (c) rely on human eyes. Right after rebuilding a material, the previous version may still be captured, so wait a few seconds and capture again.
- **The editor's non-Lumen (low / medium quality) display cannot be used to judge brightness on a device.** Inside a fixed-exposure post-process volume, setting the editor's GI to Medium made it pure white regardless of the sky and sun values (any of 30-300), while a device with the same values was dark. Tune brightness by "change the value, Push, look on a device". While no human can check, do not rely only on values the AI can measure (pixel values); make the human's judgement final. If the measured value and the human's eye differ, take the human's judgement.
- If the viewport is in "game view (G key)", editing displays such as control-rig spheres and arrows are hidden. Return with `LevelEditorSubsystem.editor_set_game_view(False)`.
- Saving a level with quality left at Low mixes in the per-quality settings. Return the quality setting to Epic (the highest) before saving. Do not leave a state where lights were turned on by hand to check.

## Anti-patterns
- Finishing work with the view mode left on Wireframe.
- Capturing from a different viewpoint each time and judging "it got better".
- Reporting numeric improvement as visual improvement.
- Judging "top quality" only by the maker's self-scoring (things get missed). Chasing the evaluator's points without deciding a stopping condition.
- Trying to move the character with OS-synthesised key input (sending keys to the window) (it did not reach the client up to v43.x; use `InputToolset.ApplyInput` or Verse `TeleportTo`).

## Related
- [TransparentIconCapture](TransparentIconCapture.md), [McpCapabilityMatrix](McpCapabilityMatrix.md), [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)

# GameplayCameras: data-driven cameras with rigs, nodes and transitions (UE6)

> Summary: A camera system built as camera asset, director, rig and nodes. Placing the component does not make it the view target, and without a transition you get a hard cut. The node tree of a rig cannot be built from Python / MCP.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were verified in the editor and PIE.

## What it does

| Concept | Role |
|---|---|
| Camera asset | Holds the director and shared transitions |
| Director | Decides each frame which rig is active |
| Camera rig | A node tree producing position, orientation and lens |
| Node | Boom Arm, collision push, lens, framing, shakes and so on |
| Transition | How to switch rigs (blend type and conditions) |

The plugin is Experimental but enabled by default (Checked in the editor).

## How to use it

### Hooking it into a game

Use one of these.

- Add a `GameplayCameraComponent` to the pawn, set the camera asset, and call `ActivateCameraForPlayerIndex(0)`
- Set the PlayerController's `PlayerCameraManagerClass` to `GameplayCamerasPlayerCameraManager` and make the pawn the view target

The component starts in BeginPlay but does not become the view target until you call it (Checked in the editor). `SetViewTargetWithBlend` works as is, and the blend progressed the same as with the standard manager (Checked in the editor).

### Third-person boom camera

1. Put a Sequence node at the root of the rig and add children in this order.
   1. Attach To Player Pawn
   2. Offset (pivot height)
   3. Boom Arm (`BoomOffset` is applied after rotation; negative X is behind, Y is over the shoulder)
   4. Collision Push (`SafePosition=Pivot`; after the Boom Arm)
   5. Field Of View
2. Set the camera asset's director to Single and point it at this rig.

This setup is Unverified. With `InputSlot` empty, the Boom Arm uses the controller's view rotation (the pivot is the actor location and the actor yaw is ignored; Checked in the editor).

### Main directors

| Director | Use |
|---|---|
| Single | Always the same rig |
| Blueprint | Call `ActivateCameraRig` every frame from Blueprint logic |
| StateTree | An "Activate Camera Rig" task per state |
| Priority Queue | The child director with the highest priority |

An asset without a director fails the automatic build when PIE starts (Checked in the editor).

### Transitions and blends

A transition is searched in the order previous rig Exit then next rig Enter (including the asset-level ones), and the first whose conditions pass is used. Conditions are written on the previous and next rig or Gameplay Tags. Blends are Linear, Smooth, Easing, LocationRotation (separate curves for location and rotation), Orbit and Pop (cut).

### Layers and shakes

Evaluation layers stack Base, Main, Global, Visual. Put persistent additive work into Base / Global / Visual (Checked in the editor). Camera shakes run in the Visual layer, so they do not affect aiming calculations. Start them with `StartCameraShakeAsset`.

### Main defaults

| Node | Default |
|---|---|
| Field Of View | 90 degrees (horizontal; Checked in the editor) |
| Collision Push sphere radius | 10 cm |
| Lens `EnablePhysicalCamera` | false |
| Damping factors | 0 disables (follows immediately) |

A rig without an FOV node has a horizontal FOV of about 39 degrees (35 mm focal length; Checked in the editor).

## How it works

- A new rig is pushed onto the blend stack of the Main layer; once at 100% the rigs below are removed.
- Aperture, ISO, shutter and the like reach post process only when the physical camera is enabled, and never overwrite settings you overrode by hand.
- This plugin has no Verse / Scene Graph integration (as of main, 2026-11).

## Pitfalls

- Without a transition, every rig switch is a cut.
- Lens Parameters need `EnablePhysicalCamera` true for aperture or ISO to change the picture.
- Collision Push needs a pivot; place it after the Boom Arm.
- Asynchronous collision lags one frame.
- Python / MCP cannot build child nodes or transitions of a rig. Only `RootNode` can be set, one node, through another function (Checked in the editor).
- A rig without a root node writes no result (Checked in the editor).
- It is Experimental and the data format has changed between versions (in 5.7 parameter overrides moved to a PropertyBag).

## Related

- [EnhancedInput](EnhancedInput.md)
- [StateTree](StateTree.md)
- [Sequencer_MovieRender](Sequencer_MovieRender.md)

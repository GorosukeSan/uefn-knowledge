# Chaos: physics settings, async physics, destruction and network prediction (UE6)

> Summary: Defaults and usage of Chaos physics in UE6. Async physics (`bTickPhysicsAsync`) is decided when the world is created. A `GeometryCollectionActor` does not move its actor location when the pieces fall. Public Verse has no API to drive rigid bodies or forces directly.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were run in the editor and PIE.

## What it does

A physics engine covering rigid bodies, destruction (Geometry Collection), cloth, flesh, vehicles and networked physics. The rigid-body core is part of the engine; most of the rest are plugins.

| Feature | Plugin | Status and default |
|---|---|---|
| Destruction tools | ChaosEditor (Geometry Collection is enabled as a dependency) | Beta, on by default |
| Cloth (classic) | Chaos Cloth | On by default |
| Cloth (Cloth Asset / Outfit) | ChaosClothAsset / ChaosOutfitAsset | Off by default (Outfit is Beta) |
| Vehicles | ChaosVehiclesPlugin / ChaosModularVehicle | Experimental, off |
| Flesh / deformables | ChaosFlesh | Experimental, off |
| Physics-driven pose following | PhysicsControl | Released |
| Record and playback | ChaosCaching | Experimental, off |
| Physics debugging | Chaos Visual Debugger | Beta, on |

## How to use it

### Main defaults

Checked in the editor.

| Setting | Default |
|---|---|
| Gravity | -980 |
| Async physics (`bTickPhysicsAsync`) | Off (fixed dt 1/30 s) |
| Substepping (`bSubstepping`) | Off (1/60 s, up to 6 when on) |
| Max physics dt | 1/30 s |
| Solver iterations | position 8, velocity 2, projection 1 |
| Physics prediction (`bEnablePhysicsPrediction`) | Off |
| `np2.TickOffsetBufferTime` | 90 ms (its description says 60) |

### Using async physics

1. Turn on `Tick Physics Async` under Project Settings > Physics > Framerate. It applies when the world is recreated.
2. Set `bAsyncPhysicsTickEnabled` to true on the actor or component.
3. Apply forces and torques in `AsyncPhysicsTickActor` / `AsyncPhysicsTickComponent` (Async Physics Tick in Blueprint).
4. Rendering is interpolated (`p.UseAsyncInterpolation`). The lag is the fixed dt times `p.AsyncInterpolationMultiplier` (default 2).

### Predicting rigid bodies over the network

1. Turn on both `bEnablePhysicsPrediction` and `bTickPhysicsAsync`.
2. Set `PhysicsReplicationMode` of the actor to `Resimulation`. Give objects that collide with it the same mode.
3. For an input-driven pawn add `UNetworkPhysicsComponent` and define the input and state structs in C++.

The modes are `Default` / `PredictiveInterpolation` / `Resimulation` (its display name says WIP) / `None`. With Mover, the Chaos implementation described in [Mover](Mover.md) builds on this. These steps were not run.

### Destruction

Fracture a Static Mesh with Fracture mode or Dataflow and drive it with `UGeometryCollectionComponent`. At runtime, break or anchor it with `ApplyExternalStrain`, `CrumbleCluster`, `SetAnchoredByBox` and others.

To be told about breaks set `bNotifyBreaks` (default false) to true. The example below is our own (Unverified as written; the calls themselves were Checked in the editor).

```python
import unreal

def on_break(event):
    unreal.log("broke")

# gc is a GeometryCollectionComponent in PIE
gc.set_notify_breaks(True)
gc.on_chaos_break_event.add_callable(on_break)
```

A 1 m cube fractured into 41 pieces (density 2500), dropped with the default thresholds, lost 6 pieces at about 10 m/s impact and broke completely at about 24 m/s (Checked in the editor).

### Editing a Physics Asset over MCP

With the Experimental PhysicsToolsets enabled you get `PhysicsAssetToolset`. `CreateFromMesh` creates `<mesh name>_PhysicsAsset` in the same folder. Units are cm and degrees. A capsule's `Length` is the cylinder part only; total height is `Length + 2 × Radius`. `SetCapsule` with a different name adds a shape instead of replacing one. Save it yourself (Checked in the editor).

### Recording for inspection

Run `p.Chaos.StartVDRecording` in the console, do the action, run `p.Chaos.StopVDRecording`, and open the result in Chaos Visual Debugger.

## How it works

- The game thread and the physics thread keep separate representations and exchange values every step. To add physics-thread logic in C++ use `TSimCallbackObject`.
- Step modes are organised into three: `VariableSync`, `FixedSync` and `FixedAsync`. `SetAsyncDeltaTime` is deprecated in 6.0 (use `SetStepMode` / `SetFixedDeltaTime`).
- The new rigid-body API (`UE::Physics`, RigidPhysics module) is Experimental and switched off in normal builds, so it cannot be used.

## Pitfalls

- Toggling `bTickPhysicsAsync` at runtime has no effect.
- No code was found reading the `bSubsteppingAsync` setting shown in the settings window (it may do nothing).
- `p.Chaos.Solver.Iterations.*` default to -1 (use project settings). A value overrides every solver.
- A `GeometryCollectionActor` keeps its actor location when the pieces fall. Read the root transform with `GetRootCurrentTransform` (Checked in the editor).
- Physics starts slightly late right after PIE begins (Checked in the editor).
- The old cloth editor plugins are marked Deprecated. Start new work with ChaosClothAssetEditorCore.
- Scene Graph has collision queries, but there is no public Verse API for rigid bodies, forces or mass (as of main, 2026-11).

## Related

- [Mover](Mover.md)
- [ControlRig_IKRig](ControlRig_IKRig.md)
- [Iris](Iris.md)
- [Niagara](Niagara.md)

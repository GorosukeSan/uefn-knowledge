# Cadence: fixed-step network physics and prediction (UE6)

> Summary: Cadence is a client-prediction plugin that rewinds and resimulates the game thread and Chaos physics together. Enabling the plugin does nothing while `cadence.Enable` is 0, and if the physics settings are incomplete it logs an error and runs the stock Tick.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were run in Standalone PIE.

## What it does

A network physics system that runs on a fixed time step (Experimental, disabled by default). It handles all of the following.

- Compares predicted state with server state and, when they differ, rewinds and replays both physics and gameplay
- Records Enhanced Input per frame, replicates it, and replays it during resimulation
- Aligns the client's tick offset and slightly stretches or shrinks client time

The related plugins are these.

| Plugin | Role | Enabling |
|---|---|---|
| Cadence | The core | Could be enabled (Checked in the editor) |
| CadenceInput | Input recording and replay; enabled together as a dependency of Cadence | Same |
| CadenceSceneGraph | Replication and correction of Scene Graph entities and Verse `<predicts>` variables | Could not be enabled in a source build: its dependencies did not resolve |

## How to use it

1. Enable Cadence in the `.uproject` and restart the editor.
2. Set up the project settings.
   - Turn on `Physics Prediction > Enable Physics Prediction` (without it nothing is corrected)
   - With the default frame model, also turn on `Tick Physics Async`
   - Keep `p.ForceDisableAsyncPhysics` at 0
   - Do not use PIE fixed frame rates (ServerFixedFPS / ClientFixedFPS)
3. Set the CVar `cadence.Enable 1` and start PIE (Checked in the editor).

Example of putting it in a config file (Unverified):

```ini
; DefaultEngine.ini
[SystemSettings]
cadence.Enable=1
```

The settings are checked at world BeginPlay. If something is missing, each reason is logged on its own line and the world keeps running the stock Tick (no crash). Inspect the state with `cadence.Debug.DumpState` (log) or `cadence.Debug.OnScreen` (screen) (`DumpState` Checked in the editor).

The subsystem is created only for Game and PIE worlds, not for the editor world.

### Two frame models (`cadence.FrameModel`)

| Value | Name | Behaviour |
|---|---|---|
| 1 (default) | VariableFrame | One `World->Tick` per engine frame; physics runs asynchronously at a fixed step |
| 0 | FixedSubTick | N calls of `World->Tick` at a fixed dt per frame, one per physics step. `MaxPhysicsDeltaTime` must be at least the fixed dt |

Use the same value on the server and every client.

### Main CVars

| CVar | Default | Meaning |
|---|---|---|
| `cadence.Enable` | 0 | Master switch |
| `cadence.FrameModel` | 1 | See the table above |
| `cadence.FixedDeltaTime` | 1/30 | Fixed step in seconds |
| `cadence.MaxSubstepsPerOuterFrame` | 8 | Cap on fixed sub-ticks per frame; the excess is dropped |
| `cadence.VariableFrame.ResimAlways` | 1 | Rewind on every server state; 0 only when a threshold is exceeded |
| `CadenceInput.EnableRecording` | 1 | Input recording |

Tune visual smoothing with `cadence.RenderSmoothing.*`, tick alignment with `cadence.TickOffset.*` and `cadence.TimeDilation.*`, and the error thresholds with `cadence.StateCache.*ThresholdCm` and similar.

## How it works

- Cadence installs its own driver into the engine hook that decides who ticks the world, and runs the frame itself instead of the stock Tick only when it is active.
- Resimulation is commanded from one place on the game thread, which rewinds gameplay and the physics solver to the same frame number.
- For input, `UCadencePlayerInput` (derived from `UEnhancedPlayerInput`) records the Enhanced Input delegates that fire each frame. To use it project-wide set it as `DefaultPlayerInputClass`; for one player use `APlayerController::OverridePlayerInputClass`.

## Pitfalls

- Enabling the plugin alone does nothing (`cadence.Enable` defaults to 0).
- With incomplete settings PIE continues but Cadence does not engage. Look for the `REFUSING to enable` line in the log (Checked in the editor).
- The subsystem classes are not exposed in Python's `unreal` module. Get them with `unreal.load_class(None, '/Script/Cadence.CadenceSubsystem')` (Checked in the editor).
- In Standalone PIE the tick offset is never assigned (shown as `UNASSIGNED`) and no resimulation happens. Test prediction with Client / Server PIE (Client / Server is Unverified).
- Only Enhanced Input action delegates are recorded. Polling values every frame and legacy axis input are not recorded, and bindings added or removed after recording are not tracked.

## Related

- [EnhancedInput](EnhancedInput.md)
- [Chaos](Chaos.md)
- [Mover](Mover.md)
- [Iris](Iris.md)

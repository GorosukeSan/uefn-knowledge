# Niagara: playback control, driving it from Verse and AI tools in UE6

> Summary: Niagara is enabled by default in UE6. ResetSystem and Activate(true) do not remove existing particles; use ReinitializeSystem to clear and restart. It does not run on a dedicated server. The MCP NiagaraToolsets plugin is disabled by default.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
A System asset holds emitters, and modules produce particles. Emitters run on CPU or GPU (System and Emitter scripts always run on CPU; only Particle scripts move to the GPU).

- **Stateless (Lightweight) emitter**: a light version with a fixed set of modules. Bounds are fixed only. Events and custom scripts appear unsupported (an inference). Meant for many simple ambient effects.
- **Effect Type**: a culling policy shared by several Systems (distance, instance counts, visibility handling, per quality level).
- **User parameters**: values set from outside. From code you may omit the `User.` prefix.

Events need CPU. GPU-only Data Interfaces and Simulation Stages need GPU.

## How to use it
### From C++ / Blueprint
| Goal | Function |
|---|---|
| Spawn | `SpawnSystemAtLocation` / `SpawnSystemAttached` |
| Pass values | `SetVariableFloat`, `SetVariableLinearColor` and so on |
| Stop (particles live out their life) | `Deactivate()` |
| Remove at once | `DeactivateImmediate()` |
| Restart (particles stay) | `ResetSystem()` / `Activate(true)` |
| Clear particles and rebuild | `ReinitializeSystem()` |

```cpp
// User-side example (unverified): return a persistent aura to the pool by hand
UNiagaraComponent* Aura = UNiagaraFunctionLibrary::SpawnSystemAttached(
    AuraSystem, Mesh, TEXT("spine_03"), FVector::ZeroVector, FRotator::ZeroRotator,
    EAttachLocation::SnapToTarget, false, true, ENCPoolMethod::ManualRelease);
Aura->SetVariableLinearColor(TEXT("Color"), FLinearColor::Red);
// When finished
Aura->Deactivate();
Aura->ReleaseToPool();
```

Use `AutoRelease` for throwaway effects such as impacts. Touching the component after the spawn tick is not safe then, so choose `ManualRelease` if you change values later.

### Verse particle_system_component
Attach the per-asset component (derived from `particle_system_component`) to an entity; `transform_component` gives its position. `Source-read`:

| Operation | Behaviour |
|---|---|
| `Play()` | If enabled, **restarts from the beginning every time** (existing particles stay) |
| `Stop()` | Stops spawning; particles live out their life |
| `Disable()` | Disappears at once |
| `Enable()` | Plays if `AutoPlay` is true |

Set User parameters by assigning fields of the derived class. On a component coming from the actor side (a bridge), even `Stop()` removes particles at once.

### AI tools (MCP)
`NiagaraToolsets` (Experimental, editor only, disabled by default) creates Systems, reads their structure, adds modules, sets inputs and reports stack issues (`Checked in the editor`).
- Flow: create from a template, check names with `GetEmitterTopology`, change with `SetStackInputData`, verify with `GetStackIssues`.
- Status queries wait for compilation to finish (CVar `NiagaraToolset.CompileWaitTimeoutSeconds`, 120 seconds by default).

## How it works and how to check
- `fx.Niagara.DumpComponents` in the PIE world logs particle counts per emitter. GPU counts appear, but **Stateless emitters get no line and cannot be counted** (`Checked in the editor`).
- `fx.Niagara.Debug.Hud` with no arguments lists the available keys.
- While an asset is compiling or a PSO is not ready, activation waits. The very first spawn can be late.

## Pitfalls
- **`Activate()` does nothing while already active.** Use `ResetSystem()` / `Activate(true)` to restart.
- **Particles survive `ResetSystem()`** (`Checked in the editor`).
- **It does not start on a dedicated server.** Do not base server logic on Niagara state.
- **Dynamic Bounds do not work with GPU emitters** (the stack shows a warning, `Checked in the editor`). Use Fixed or Programmable.
- Verse int is truncated to int32 and float becomes single precision, so large values lose accuracy.
- `bFixedTickDelta` runs synchronously on the game thread and is expensive if overused. `bAlwaysRender` disables culling.
- For exact reproduction in Sequencer use `bDeterminism` and a fixed random seed.
- NiagaraUIRenderer draws CPU particles only.
- The Motion Design Cloner needs `r.GenerateMeshDistanceFields=True` in practice (reason unverified).

## Related
- [Water](Water.md)
- [Sequencer_MovieRender](Sequencer_MovieRender.md)
- [Chaos](Chaos.md)

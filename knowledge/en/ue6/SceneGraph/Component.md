# Component notification order, key types and ticking (UE6)

> Summary: An entity can hold only one component of each kind because of the key type defined by final_super. OnSimulate starts after OnBeginSimulation and is cancelled first at the end. User code does not run on clients or in the editor world.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does

A `component` is a unit of behaviour attached to an entity. It refers to its owner as `Entity`.

## How to use it

| Override | Called when | Notes |
|---|---|---|
| `OnAddedToScene` | It entered the scene | Call `(super:)` |
| `OnBeginSimulation` | Simulation begins | Synchronous; `OnSimulate` starts after it |
| `OnSimulate<suspends>` | Right after the start | Cancelled at the end |
| `OnEndSimulation` | The end | After `OnSimulate` is cancelled |
| `OnRemovingFromScene` | It leaves the scene | |
| `OnReceive` | A scene event arrives | [Entity](Entity.md) |

The base `OnXxx` functions are not meant to hold logic, but the engine checks that `(super:)` was called, so always call it.

Put cleanup in `OnEndSimulation` (Unverified):

```verse
using { /Verse.org/Verse }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

clock_component<public> := class<final_super>(component):
    var Seconds<private>:int = 0

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(1.0)
            set Seconds += 1

    OnEndSimulation<override>():void =
        # OnSimulate has already stopped at this point
        Print("ran {Seconds} seconds")
        (super:)OnEndSimulation()
```

## How it works

### Key types

`component` is `<final_super_base>`. The `<final_super>` class directly under it is the "key type", and an entity can hold only one of each key type.

- `spot_light_component` and `rect_light_component` both derive from `light_component`, so they cannot share an entity.
- Adding another class of the same key type fails. To swap, remove the old one first.

### Where user code runs

User overrides such as `OnBeginSimulation` are called **in a game world that is not a client**.

- They do not run in a level that is merely open in the editor. Use PIE to test.
- `OnSimulate` does not run on clients.

### State queries

`IsInScene[]` and `IsSimulating[]` test a range of states. `IsInScene[]` still succeeds inside `OnRemovingFromScene`, and `IsSimulating[]` inside `OnEndSimulation`. Do not use them to mean "not ending yet".

### Ticking

`TickEvents` is not a per-component registration; it returns **events shared by the whole world**. `PrePhysics` and `PostPhysics` are public. See [Execution_Simulation](Execution_Simulation.md).

### Replication

When a network-capable component is initialized, a replication component is added automatically.

## Pitfalls

- Returning true from `OnReceive` does not stop other components on the same entity.
- Code after a `Sleep` in `OnSimulate` does not run at the end. Clean up in `OnEndSimulation`.
- Users cannot override `OnInitialized` / `OnUninitializing`.

## Related

- [Entity](Entity.md)
- [BuiltinComponents](BuiltinComponents.md)
- [uefn: OneComponentPerBasePerEntity](../../uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md)

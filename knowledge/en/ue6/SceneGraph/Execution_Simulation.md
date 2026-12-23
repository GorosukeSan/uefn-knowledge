# Execution order in a frame, tick subscriptions, Mass and replication (UE6)

> Summary: Gameplay runs in PrePhysics, followed by transform computation, physics, PostPhysics and end of frame. TickEvents Subscribe passes DeltaTime in seconds and is cancelled when the content scope ends. It is not registered on clients.
> Applies to: UE6 development branch (main, 2026-11)

## What it does

This layer decides where Scene Graph work runs within a frame. It consists of a world-independent execution graph and a per-world subsystem that ties it to engine ticking.

## How to use it

Subscribe to `TickEvents` for per-frame work; the argument is elapsed seconds. Subscribe and cancel at the end:

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

frame_timer_component<public> := class<final_super>(component):
    var Elapsed<private>:float = 0.0
    var Subscription<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Subscription = option{TickEvents.PrePhysics.Subscribe(OnPrePhysics)}

    OnEndSimulation<override>():void =
        if (Current := Subscription?):
            Current.Cancel()
        (super:)OnEndSimulation()

    OnPrePhysics(DeltaTime:float):void =
        set Elapsed += DeltaTime
```

A `loop` with `Sleep(0.0)` in `OnSimulate` also runs every frame. Use `TickEvents` when you need to choose before or after physics.

## How it works

### Order within a frame

```
PrePhysics      : Gameplay → transforms finalized → readers of final transforms (actor interop etc.)
StartPhysics / DuringPhysics / EndPhysics
PostPhysics
End of frame    : transforms recomputed → EndFrame
```

- Transforms are computed twice per frame: before physics, and before rendering (to pick up late animation values).
- `PrePhysics` and `PostPhysics` are the phases exposed to users.

### Subscription lifetime

- A subscription is tied to the content scope at the time of subscribing and is cancelled when that scope is torn down.
- Subscribing is not predicted, so **subscribing on a client registers nothing**.

### agent and player

`agent` derives from `entity`, and `player` from `agent`. When a player joins, an agent is created and added to the simulation_entity.

### Mass

- An entity gets a Mass entity when it enters the scene, except root entities. Children are created in a batch.
- A lifecycle notification does not guarantee the Mass entity is built yet.
- Scene Graph actually uses Mass mainly for rendering (meshes, lights), passing transforms, and easing modifiers.

### Replication (Iris)

- Replication applies to games that are neither Standalone nor replay playback (in the editor, PIE).
- A network-capable component brings a replication component with it, and replication starts when simulation begins.
- Transforms are sent with the server frame number, and clients reconcile them with prediction.

## Pitfalls

- A `Subscribe` that you expect to run on a client does nothing.
- The public `TickEvents` API has no way to order callbacks within a phase. Put work that needs an order into one function.
- Behaviour that depends on internal settings such as console variables may change between versions.

## Related

- [Component](Component.md)
- [ActorBridge](ActorBridge.md)

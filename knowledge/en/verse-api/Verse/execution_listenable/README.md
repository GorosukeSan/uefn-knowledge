# execution_listenable

> Summary: The type of events that arrive every frame, before or after physics. `TickEvents.PrePhysics` and `TickEvents.PostPhysics` on a `component` have this type.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
It is a `listenable(float)`, so both `Subscribe` and `Await` work. The value is the number of seconds since the last frame.

- `Subscribe`: run code every frame for as long as you need. Cancel the returned `cancelable` in `OnEndSimulation`.
- `Await`: wait for the next frame once, inside `OnSimulate`.

See [tick_events](../tick_events/README.md) for a `Subscribe` sample and for choosing between before and after. `Await` looks like this.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Runs from 0 to 1 over 2 seconds
fade_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        var Elapsed:float = 0.0
        loop:
            if (Elapsed >= 2.0):
                break
            # Wait and receive the elapsed seconds at once
            set Elapsed += TickEvents.PostPhysics.Await()
            Apply(Clamp(Elapsed / 2.0, 0.0, 1.0))

    Apply(Progress:float):void =
        Print("progress {Progress}")
```

## Behavior and notes
In a session running at about 30 fps, `PrePhysics` and `PostPhysics` each arrived 30 times in one second with a value of about 0.033. They stopped after `Cancel()` (v44.00). The count depends on the frame rate, so always multiply movement by the seconds you receive.

## Declaration
```verse
@predicts_compatible
# Users to subscribe to, or await on, a DeltaTime based callback from one of the phases in a component's `TickEvents` object.
execution_listenable<native><public> := class<epic_internal>(listenable(float)):
    # Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
    Await<native><override>()<suspends>:float

    # Subscribe a callback function to this TickEvent phase. The input parameter to your function (DeltaTime) is the time that has passed between the last update and the current update.
    Subscribe<native><override>(Callback:type {_(:float):void})<transacts>:cancelable
```

## Functions
| Function | Description |
| --- | --- |
| `Await` | Waits for the next one and returns the seconds since the last frame |
| `Subscribe` | Registers a function to call every frame with the seconds since the last frame |

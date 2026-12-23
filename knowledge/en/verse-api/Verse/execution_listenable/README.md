# execution_listenable

> Summary: Users to subscribe to, or await on, a DeltaTime based callback from one of the phases in a component's `TickEvents` object.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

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
| Function | Description (digest) |
| --- | --- |
| [Await](Await.md) | Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`. |
| [Subscribe](Subscribe.md) | Subscribe a callback function to this TickEvent phase. The input parameter to your function (DeltaTime) is the time that |

## Specification
- UEFN, in the editor: subscribing `TickEvents.PrePhysics` and `PostPhysics` for 1 second gave 30 calls each, with a last DeltaTime of 0.033394.

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.

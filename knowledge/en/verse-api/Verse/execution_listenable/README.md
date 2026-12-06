# execution_listenable

> Summary: Users to subscribe to, or await on, a DeltaTime based callback from one of the phases in a component's `TickEvents` object.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@predicts_compatible
# Users to subscribe to, or await on, a DeltaTime based callback from one of the phases in a component's `TickEvents` object.
execution_listenable<native><public> := class<epic_internal>(listenable(float)):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Await](Await.md) | Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`. |
| [Subscribe](Subscribe.md) | Subscribe a callback function to this TickEvent phase. The input parameter to your function (DeltaTime) is the time that |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.

# event

> Summary: A *recurring*, successively signaled parametric `event` with a `payload` allowing a simple mechanism to coordinate between concurrent tasks.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# A *recurring*, successively signaled parametric `event` with a `payload` allowing a simple mechanism to coordinate between concurrent tasks.
event<native><public>(t:type) := class(signalable(t), awaitable(t), @available {MinUploadedAtFNVersion := 4300} listenable(t)):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Verse_event_Variance_Inherited](Verse_event_Variance_Inherited.md) |  |
| [Verse_event_Variance](Verse_event_Variance.md) |  |
| [Await](Await.md) | Suspends the current task until another task calls `Signal`. If called during another invocation of `Signal`, the the ta |
| [Signal](Signal.md) | Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.  Tasks are resumed in |
| [Subscribe](Subscribe.md) | Registers `Callback` to be invoked each time `Signal` is called. Call `Cancel` on the returned `cancelable` to unregiste |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Signal(9) first, then Await (cut off after 0.3 seconds)` → `awaitAfterSignal=-1`
- Partially verified (v44.00, in the editor): `Signal(7) on another branch during Await` → `await=7`

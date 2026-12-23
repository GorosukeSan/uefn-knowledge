# event

> Summary: A *recurring*, successively signaled parametric `event` with a `payload` allowing a simple mechanism to coordinate between concurrent tasks.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# A *recurring*, successively signaled parametric `event` with a `payload` allowing a simple mechanism to coordinate between concurrent tasks.
event<native><public>(t:type) := class(signalable(t), awaitable(t), @available {MinUploadedAtFNVersion := 4300} listenable(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/event:)Verse_event_Variance_Inherited<private>(:t):tuple(t, t, t) = external {}

    (/Verse.org/Verse/event:)Verse_event_Variance<private>(:t):tuple(t, t) = external {}

    # Suspends the current task until another task calls `Signal`.
    # If called during another invocation of `Signal`, the the task will still suspend and resume during the next call to `Signal`.
    Await<native><override>()<suspends>:t

    # Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.
    #
    # Tasks are resumed in the order they were suspended. Each task will perform as much work as it can until it encounters a blocking call, whereupon it will transfer control to the next suspended task.
    Signal<native><override>(Val:t):void

    @available {MinUploadedAtFNVersion := 4300}
    # Registers `Callback` to be invoked each time `Signal` is called.
    # Call `Cancel` on the returned `cancelable` to unregister `Callback`.
    Subscribe<native><override>(Callback:type {_(:t):void})<transacts>:cancelable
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

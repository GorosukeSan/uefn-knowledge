# signalable

> Summary: A parametric interface implemented by events with a `payload` that can be signaled. Can be used with `awaitable`, `subscribable`, or both (see: `listenable`).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# A parametric interface implemented by events with a `payload` that can be signaled.
# Can be used with `awaitable`, `subscribable`, or both (see: `listenable`).
signalable<native><public>(payload:type) := interface:
    (/Verse.org/Verse/signalable:)Verse_signalable_Variance<private>(:payload):tuple() = external {}

    # Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added to this event by `subscribable.Subscribe`.
    Signal<native_callable><public>(Val:payload):void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Verse_signalable_Variance](Verse_signalable_Variance.md) |  |
| [Signal](Signal.md) | Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Signal twice via signalable(int)` → `count=2 sum=3`

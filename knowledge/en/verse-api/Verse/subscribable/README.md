# subscribable

> Summary: A parametric interface implemented by events with a `payload` that can be subscribed to. Matched with `signalable.`
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# A parametric interface implemented by events with a `payload` that can be subscribed to.
# Matched with `signalable.`
subscribable<native><public>(t:type) := interface:
    (/Verse.org/Verse/subscribable:)Verse_subscribable_Variance<private>():tuple(t) = external {}

    # Registers `Callback` to be invoked on matching calls to `signable.Signal`.
    # Returns an unsubscriber object. Call `cancelable.Cancel` on the unsubscriber to unregister `Callback`.
    Subscribe<public>(Callback:type {_(:t):void})<transacts>:cancelable
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Verse_subscribable_Variance](Verse_subscribable_Variance.md) |  |
| [Subscribe](Subscribe.md) | Registers `Callback` to be invoked on matching calls to `signable.Signal`. Returns an unsubscriber object. Call `cancela |

## Behavior in the editor
- v44.00: `Subscribe to event(int) as subscribable(int) → Signal(6)` → `count=1 sum=6`
- v44.00: `Two Subscribes and one spawned Await. Wait one frame after Signal(2)` → `count=2 sum=2004`

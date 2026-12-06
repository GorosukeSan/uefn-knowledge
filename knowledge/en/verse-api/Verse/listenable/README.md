# listenable

> Summary: A parametric interface combining `awaitable` and `subscribable`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# A parametric interface combining `awaitable` and `subscribable`.
listenable<native><public>(payload:type) := interface(awaitable(payload), subscribable(payload)):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Verse_listenable_Variance_Inherited](Verse_listenable_Variance_Inherited.md) |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe and Await to event(int) as listenable(int) → Signal(4)` → `await=4 sum=0` (different from the expected `await=4 sum=4`)

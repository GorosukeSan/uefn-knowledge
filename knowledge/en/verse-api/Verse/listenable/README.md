# listenable

> Summary: A parametric interface combining `awaitable` and `subscribable`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# A parametric interface combining `awaitable` and `subscribable`.
listenable<native><public>(payload:type) := interface(awaitable(payload), subscribable(payload)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/listenable:)Verse_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Verse_listenable_Variance_Inherited](Verse_listenable_Variance_Inherited.md) |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe and Await to event(int) as listenable(int) → Signal(4)` → `await=4 sum=0` (different from the expected `await=4 sum=4`)

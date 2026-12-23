# listenable

> Summary: A parametric interface combining `awaitable` and `subscribable`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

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
- v44.00: `Subscribe and Await to event(int) as listenable(int) → Signal(4)` → `await=4 sum=0` (different from the expected `await=4 sum=4`)

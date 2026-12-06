# disposable

> Summary: Implemented by classes whose instances have limited lifetimes.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Implemented by classes whose instances have limited lifetimes.
disposable<native><public> := interface:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Dispose](Dispose.md) | Cleans up this object. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Dispose a creative_prop twice (does it error?)` → `doubleDispose valid=f`

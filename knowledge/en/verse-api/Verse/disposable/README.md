# disposable

> Summary: Implemented by classes whose instances have limited lifetimes.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Implemented by classes whose instances have limited lifetimes.
disposable<native><public> := interface:
    # Cleans up this object.
    Dispose<public>():void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Dispose](Dispose.md) | Cleans up this object. |

## Behavior in the editor
- v44.00: `Dispose a creative_prop twice (does it error?)` → `doubleDispose valid=f`

## Specification
- The implementation runs every time `Dispose` is called (called twice, `disposed | disposed`). Whether to ignore the second time is up to the implementation. In the UEFN editor, creative_prop causes no error when called twice.

# easing_function

> Summary: Base class for an animation easing function.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Base class for an animation easing function.
easing_function<native><public> := class<abstract><computes><epic_internal>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Evaluate](Evaluate.md) |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Evaluate 3 kinds of easing_function at 0 and 1` → `ends(0/1)=0.000000/1.000000 0.000000/1.000000 0.000000/1.000000 `

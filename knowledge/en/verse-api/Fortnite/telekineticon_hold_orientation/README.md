# telekineticon_hold_orientation

> Summary: Used with `telekineticon_component.HoldOrientation` to determine the object`s rotation when held.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Items`

## Declaration
```verse
# Used with `telekineticon_component.HoldOrientation` to determine the object`s rotation when held.
telekineticon_hold_orientation<native><public> := enum<open>:
    # The object maintains its orientation relative to when it was held.
    AsGrabbed
    # The object does not have a set rotation. Instead, it is rotated as forces interact with it.
    None
```

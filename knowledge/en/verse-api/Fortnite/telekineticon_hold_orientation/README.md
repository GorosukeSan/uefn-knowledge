# telekineticon_hold_orientation

> Summary: Used with `telekineticon_component.HoldOrientation` to determine the object`s rotation when held.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Items`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used with `telekineticon_component.HoldOrientation` to determine the object`s rotation when held.
telekineticon_hold_orientation<native><public> := enum<open>:
```

## Values
```verse
AsGrabbed  # The object maintains its orientation relative to when it was held.
None  # The object does not have a set rotation. Instead, it is rotated as forces interact with it.
```

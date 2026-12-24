# telekineticon_hold_orientation

> Summary: Chooses whether an object held from a distance keeps its orientation or turns freely.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Items`

## When to use it
Set it in `HoldOrientationType` of [telekineticon_component](../telekineticon_component/README.md). `AsGrabbed` keeps the orientation from when it was grabbed, which suits stacking boxes. With `None` it turns as forces act on it, which gives a loose, swinging feel.

## Declaration
```verse
# Used with `telekineticon_component.HoldOrientation` to determine the object`s rotation when held.
telekineticon_hold_orientation<native><public> := enum<open>:
    # The object maintains its orientation relative to when it was held.
    AsGrabbed
    # The object does not have a set rotation. Instead, it is rotated as forces interact with it.
    None
```

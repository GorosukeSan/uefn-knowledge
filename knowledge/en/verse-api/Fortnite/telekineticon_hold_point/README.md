# telekineticon_hold_point

> Summary: Chooses where on an object it is held from a distance.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Items`

## When to use it
Set it in `HoldPointType` of [telekineticon_component](../telekineticon_component/README.md). `GrabPoint` holds the spot you aimed at, like pinching the end of a long board. `CenterOfMass` holds the balance point, so it stays steady wherever you aim. For puzzles about arranging objects, `CenterOfMass` is easier to handle.

## Declaration
```verse
# Used with `telekineticon_component.HoldPoint` to determine where on an object the object is held.
telekineticon_hold_point<native><public> := enum<open>:
    # The point on the object from the reticle to the object through the camera when the object is grabbed.
    GrabPoint
    # The point of the object representing the object`s balance point.
    CenterOfMass
```

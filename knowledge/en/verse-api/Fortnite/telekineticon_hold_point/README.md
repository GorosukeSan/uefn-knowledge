# telekineticon_hold_point

> Summary: Used with `telekineticon_component.HoldPoint` to determine where on an object the object is held.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Items`

## Declaration
```verse
# Used with `telekineticon_component.HoldPoint` to determine where on an object the object is held.
telekineticon_hold_point<native><public> := enum<open>:
    # The point on the object from the reticle to the object through the camera when the object is grabbed.
    GrabPoint
    # The point of the object representing the object`s balance point.
    CenterOfMass
```

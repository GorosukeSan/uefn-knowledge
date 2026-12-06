# player

> Summary: player
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation`

## Declaration
```verse
player<native><public> := class<unique><persistent><module_scoped_var_weak_map_key><epic_internal>(agent):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [IsActive](IsActive.md) | Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding p |
| [ProjectWorldToViewport](ProjectWorldToViewport.md) (extension) | Transforms a 3D world position to viewport space coordinates in centimeters. Returns a vector3 where `Left` is the horiz |
| [DeprojectViewportToWorld](DeprojectViewportToWorld.md) (extension) | Transforms the given viewport space coordinates into 3D world origin and direction vectors. ViewportPosition is in centi |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsActive of a player and the number of players` → `active=true players=1`

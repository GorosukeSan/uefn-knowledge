# player

> Summary: player
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Simulation`

## Declaration
```verse
player<native><public> := class<unique><persistent><module_scoped_var_weak_map_key><epic_internal>(agent):
    # Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding player having joined the game and not yet left. Using a `player` as a module-scope `var` `weak_map` key when this method fails results in a runtime error.
    IsActive<native><public>()<decides><reads>:void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [IsActive](IsActive.md) | Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding p |
| [ProjectWorldToViewport](ProjectWorldToViewport.md) (extension) | Transforms a 3D world position to viewport space coordinates in centimeters. Returns a vector3 where `Left` is the horiz |
| [DeprojectViewportToWorld](DeprojectViewportToWorld.md) (extension) | Transforms the given viewport space coordinates into 3D world origin and direction vectors. ViewportPosition is in centi |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsActive of a player and the number of players` → `active=true players=1`

## Notes
- `AddComponents` and `AddEntities` are ignored without any error (verified (v44.10, in the editor)). `AddTag` can be used and remains after respawn. → PlayerEntity

## Example
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# agent が player のときだけ入力を取る
GetInput(A:agent):?player_input =
    if (P := player[A]):
        return option{GetPlayerInput[P]}
    false
```

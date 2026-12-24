# transform
> Summary: The older type that combines a position, a rotation and a scale. `GetTransform()` of devices and props returns it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## When to use it
There is little reason to create one yourself any more. Replace `GetTransform()` with `GetGlobalTransform()` and you receive the same information as a [transform](../../Verse/transform/README.md) from `/Verse.org/SpatialMath`. Since v44.00, `TeleportTo` and `SpawnProp` also take the new type.

Where the old type remains, for example in `@editable` values already placed, convert it with [FromTransform](../SpatialMath/README.md) before use. That is safer than converting the position, rotation and scale one by one: the sign of left and right must not flip for a scale, and `FromTransform` handles that difference.

## How to use it
This example moves a prop to a goal that is stored in the level as the old type.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary }
using { /Verse.org/Simulation }

prop_goal_device := class(creative_device):
    @editable
    MovingProp:creative_prop = creative_prop{}

    # Keep the old type so that the value set in the level survives
    @editable
    Goal:SpatialMath.transform = SpatialMath.transform:
        Scale := SpatialMath.vector3{X := 1.0, Y := 1.0, Z := 1.0}

    @editable
    MoveSeconds:float = 2.0

    OnBegin<override>()<suspends>:void =
        # From here on, only the new type is needed
        NewGoal := SpatialMath.FromTransform(Goal)
        Result := MovingProp.MoveTo(NewGoal, MoveSeconds)
        if (Result = move_to_result.WillNotReachDestination):
            Print("The prop could not reach the goal")
```

## Applying it to a point
`TransformVector(T, V)` applies a `transform` to a point: scale, then rotation, then translation. With the new type you write `V * T`. `TransformVectorNoScale(T, V)`, which leaves out the scale, corresponds to `V * T.Rotation + T.Translation`.

Neither type can go into save data. Save only the position as a `vector3`.

## Declaration
```verse
# A combination of scale, rotation, and translation, applied in that order.
(/UnrealEngine.com/Temporary/SpatialMath:)transform<native><public> := struct<concrete><computes>:
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Translation` | `(/UnrealEngine.com/Temporary/SpatialMath:)vector3` | Position (cm). |
| `Rotation` | `(/UnrealEngine.com/Temporary/SpatialMath:)rotation` | Rotation ([rotation](../rotation/README.md)). |
| `Scale` | `(/UnrealEngine.com/Temporary/SpatialMath:)vector3` | Size multiplier per axis. |

## Related
- [How the two SpatialMath modules differ](../SpatialMath/README.md)

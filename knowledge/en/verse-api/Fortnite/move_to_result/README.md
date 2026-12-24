# move_to_result
> Summary: Tells whether `MoveTo` of a prop or device reached its destination.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
`MoveTo` of a [creative_prop](../creative_prop/README.md) and similar objects waits until the move ends and returns this value. With `WillNotReachDestination` the object is not at its destination, so check it before the next step.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Simulation }

OpenDoor(Door:creative_prop, OpenPosition:vector3, OpenRotation:rotation)<suspends>:void =
    Moved := Door.MoveTo(OpenPosition, OpenRotation, 1.0)
    if:
        Moved = move_to_result.WillNotReachDestination
        # It did not open fully, so put it at the open position directly
        Door.TeleportTo[OpenPosition, OpenRotation]
    then:
        Print("Opened directly")
```

The value does not say why it could not arrive. As the digest suggests, look at the debug log in UEFN. `NavigateTo` of NPCs reports its result with different types ([npc_actions_component](../npc_actions_component/README.md)).

## Declaration
```verse
# Results for `MoveTo`.
move_to_result<public> := enum:
    # The destination has been reached.
    DestinationReached
    # The destination will not be reached. See debug log in UEFN for more info.
    WillNotReachDestination
```

## Values
| Value | Description |
| --- | --- |
| `DestinationReached` | Reached the destination. |
| `WillNotReachDestination` | Cannot reach the destination. |

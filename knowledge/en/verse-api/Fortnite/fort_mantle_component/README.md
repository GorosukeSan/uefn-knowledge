# fort_mantle_component

> Summary: The component for grabbing a ledge and climbing up.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it to stop climbing in an escape game with walls that must hold, or on a course with one intended path. Vaulting low obstacles while running is in [fort_hurdle_component](../fort_hurdle_component/README.md).

## How to use it
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# When the escape game starts. Body is the character's entity
LockWalls<public>(Body:entity):void =
    if (Mantle := Body.GetComponent[fort_mantle_component]):
        Mantle.Disable()
    # Vaulting low fences is a separate component, so stop it too
    if (Hurdle := Body.GetComponent[fort_hurdle_component]):
        Hurdle.Disable()
```

The two checks are separate so that a character missing one component still has the other disabled.

## Behavior and notes
- `MinLedgeHeight` is a lower limit: ledges below this height are not mantled. It is not the highest ledge a character can reach, so raising it does not let players climb taller walls. The standard is 245 cm on land and 140 cm in water (v44.00).
- Players who respawn or join later can climb again, so disable it on every spawn ([how to](../fort_locomotion_component/README.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating traversal onto ledges above hurdle height
fort_mantle_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Minimum ledge height the character can mantle onto, in cm.
    var<private> MinLedgeHeight<native><public>:float = external {}

    SetMinLedgeHeight<native><public>(NewMinLedgeHeight:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Minimum ledge height the character can mantle onto while in water, in cm.
    var<private> MinLedgeHeightInWater<native><public>:float = external {}

    SetMinLedgeHeightInWater<native><public>(NewMinLedgeHeightInWater:float)<transacts>:void

    MantleEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `MinLedgeHeight` `@editable` | `float` | Lowest ledge that can be mantled (cm, standard 245). |
| `MinLedgeHeightInWater` `@editable` | `float` | Lowest ledge that can be mantled from water (cm, standard 140). |
| `MantleEvent` | `listenable(entity)` | Signaled when the character mantles. |

## Functions
| Function | Description |
| --- | --- |
| `SetMinLedgeHeight` | Sets the lower limit on land (0 to 10000). |
| `SetMinLedgeHeightInWater` | Sets the lower limit in water (0 to 10000). |
| `Enable` / `Disable` | Allows or forbids mantling. |
| `IsEnabled` | Succeeds while mantling is allowed. |

## Related
- [fort_hurdle_component](../fort_hurdle_component/README.md)
- [learn: adjusting mantling](https://learn.gorosuke.net/en/component-docs/character/fort-mantle-component/)

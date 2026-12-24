# fort_boosted_jump_component

> Summary: The component for the long, boosted jump made by sprinting off a ledge.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it to decide how far players can leap between rooftops. Ordinary jumps are not affected. Those are in [fort_jump_component](../fort_jump_component/README.md).

## How to use it
`HorizontalVelocity` decides the distance and `VerticalVelocity` the height. The standard values are 1024 and 80 (cm/s), so the leap is almost entirely horizontal.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# On entering a course with wide gaps. Body is the character's entity
UseWideGapRule<public>(Body:entity):void =
    if (Boosted := Body.GetComponent[fort_boosted_jump_component]):
        Boosted.SetHorizontalVelocity(1400.0)
        Boosted.SetVerticalVelocity(300.0)
```

On a course where leaps should not be possible, `Disable` leaves only ordinary jumps. Subscribe to `BoostedJumpEvent` to know when one happens.

## Behavior and notes
- It takes a sprint to trigger. While [fort_sprint_component](../fort_sprint_component/README.md) is disabled, there is no chance to use it.
- The numbers were read from the standard character in v44.00. A respawn returns to them ([how to reapply](../fort_locomotion_component/README.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating an amplified launch impulse when jumping from a ledge while sprinting
fort_boosted_jump_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Vertical jump velocity during a boosted jump, in cm/s.
    var<private> VerticalVelocity<native><public>:float = external {}

    SetVerticalVelocity<native><public>(NewVerticalVelocity:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Horizontal velocity the character is instantly boosted to when performing a boosted jump, in cm/s.
    var<private> HorizontalVelocity<native><public>:float = external {}

    SetHorizontalVelocity<native><public>(NewHorizontalVelocity:float)<transacts>:void

    BoostedJumpEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `HorizontalVelocity` `@editable` | `float` | Horizontal speed of the leap (cm/s, standard 1024). |
| `VerticalVelocity` `@editable` | `float` | Vertical speed of the leap (cm/s, standard 80). |
| `BoostedJumpEvent` | `listenable(entity)` | Signaled on each boosted jump. |

## Functions
| Function | Description |
| --- | --- |
| `SetHorizontalVelocity` / `SetVerticalVelocity` | Sets the horizontal and vertical speeds (0 to 10000). |
| `Enable` / `Disable` | Turns boosted jumps on or off. |
| `IsEnabled` | Succeeds while it is enabled. |

## Related
- [fort_jump_component](../fort_jump_component/README.md)
- [learn: adjusting boosted jumps](https://learn.gorosuke.net/en/component-docs/character/fort-boosted-jump-component/)

# fort_sprint_component

> Summary: The component for sprinting: its speed, its energy cost and shoulder-bashing doors.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it to give roles different sprints, or to forbid sprinting. Ordinary running speed is in [fort_locomotion_component](../fort_locomotion_component/README.md), so change that first if players should simply be faster.

## How to use it
In this game of tag, runners never tire, while the tagger is faster but cannot keep it up for long.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

tag_role<public> := enum{Runner, Tagger}

# When the role is decided. Body is the character's entity
ApplySprintRole<public>(Body:entity, Role:tag_role):void =
    if (Sprint := Body.GetComponent[fort_sprint_component]):
        case (Role):
            tag_role.Runner =>
                Sprint.SetSprintSpeed(770.0)
                Sprint.SetSprintEnergyCost(0.0)
                Sprint.SetShoulderBash(false)
            tag_role.Tagger =>
                Sprint.SetSprintSpeed(900.0)
                Sprint.SetSprintEnergyCost(30.0)
                Sprint.SetShoulderBash(true)
```

Each role sets the same items because roles can swap during the game. If only the tagger set the speed, a player who became a runner again would keep 900. 770 is the standard speed.

By default sprinting uses 15 energy per second and each jump during a sprint uses 20. Setting `SetSprintEnergyCost` to 0 still leaves the jump cost, so set `SetSprintJumpEnergyCost` to 0 as well if players should never tire.

For effects that last during a sprint, such as louder footsteps or wind, start them on `EnterSprintEvent` and stop them on `ExitSprintEvent`.

## Behavior and notes
- The standard speed is 770, 1.4 times the running speed of 550. If you raise the running speed above 770, raise the sprint too, or sprinting becomes slower than running.
- With `SetShoulderBash(false)`, players can no longer burst through closed doors while sprinting. That helps in a chase where doors should buy time.
- The numbers were read from the standard character in v44.00. A respawn returns to them, so apply role settings on every spawn ([how to](../fort_locomotion_component/README.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating sprint settings to drive Fortnite sprinting movement
fort_sprint_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while sprinting, in cm/s.
    var<private> SprintSpeed<native><public>:float = external {}

    SetSprintSpeed<native><public>(NewSprintSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Sets the maximum acceleration, which is the rate of change of velocity.
    var<private> SprintAcceleration<native><public>:float = external {}

    SetSprintAcceleration<native><public>(NewAcceleration:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Energy consumption per second, when actively Sprinting.
    var<private> SprintEnergyCost<native><public>:float = external {}

    SetSprintEnergyCost<native><public>(NewSprintEnergyCost:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Energy consumed each time the character jumps while sprinting.
    var<private> SprintJumpEnergyCost<native><public>:float = external {}

    SetSprintJumpEnergyCost<native><public>(NewSprintJumpEnergyCost:float)<transacts>:void

    @editable {}
    # Determines if a character can shoulder bash through closed doors while sprinting.
    var<private> ShoulderBash<native><public>:logic = external {}

    SetShoulderBash<native><public>(NewShoulderBash:logic)<transacts>:void

    EnterSprintEvent<native><public>:listenable(entity) = external {}

    ExitSprintEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SprintSpeed` `@editable` | `float` | Sprint speed (cm/s, standard 770). |
| `SprintAcceleration` `@editable` | `float` | Maximum acceleration while sprinting (cm/s², standard 700). |
| `SprintEnergyCost` `@editable` | `float` | Energy used per second of sprinting (standard 15). |
| `SprintJumpEnergyCost` `@editable` | `float` | Energy used by each jump while sprinting (standard 20). |
| `ShoulderBash` `@editable` | `logic` | Whether sprinting breaks through closed doors (standard `true`). |
| `EnterSprintEvent` | `listenable(entity)` | Signaled when a sprint starts. |
| `ExitSprintEvent` | `listenable(entity)` | Signaled when a sprint ends. |

## Functions
| Function | Description |
| --- | --- |
| `SetSprintSpeed` | Sets the sprint speed (0 to 10000). |
| `SetSprintAcceleration` | Sets the maximum acceleration (0 to 100000). |
| `SetSprintEnergyCost` | Sets the energy used per second (0 to 10000). |
| `SetSprintJumpEnergyCost` | Sets the energy used per jump (0 to 10000). |
| `SetShoulderBash` | Sets whether doors can be broken through. |
| `Enable` / `Disable` | Allows or forbids sprinting. |
| `IsEnabled` | Succeeds while sprinting is allowed. |

## Related
- [fort_locomotion_component](../fort_locomotion_component/README.md)
- [fort_slide_component](../fort_slide_component/README.md)
- [learn: controlling sprints](https://learn.gorosuke.net/en/component-docs/character/fort-sprint-component/)

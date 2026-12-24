# fort_jump_component

> Summary: The component that sets how strong jumps are and how they weaken when repeated. It can also forbid jumping.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it for boots that jump higher, puzzles with a limited number of jumps, or areas where jumping is forbidden. To launch someone once when they step on something, use a [jump pad](../../../uefn/06_Samples/JumpPad.md) instead.

## How to use it
This lets a character jump a set number of times and then no more. `JumpEvent` is signaled each time that body jumps.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Spawn this when the puzzle starts. Body is the character's entity
LimitJumps<public>(Body:entity, JumpCount:int)<suspends>:void =
    if (Jump := Body.GetComponent[fort_jump_component]):
        for (Index := 1..JumpCount):
            Jump.JumpEvent.Await()
        Jump.Disable()

# When leaving the puzzle
AllowJumps<public>(Body:entity):void =
    if (Jump := Body.GetComponent[fort_jump_component]):
        Jump.Enable()
```

If players can leave midway, `race` `LimitJumps` against waiting for them to leave, so the counting stops before you call `AllowJumps`.

### Weaker repeated jumps
`JumpChainVelocityScalars` lists the multipliers for repeated jumps, starting with the first. The standard is `1.0, 1.0, 0.75, 0.5, 0.25`, so the fifth jump has a quarter of the strength. For a course of continuous jumps, set them all to `1.0`.

`JumpChainInterval` is how close together jumps must be to count as repeated. The standard is 1 second.

```verse
Jump.SetJumpChainVelocityScalars(array{1.0, 1.0, 1.0, 1.0, 1.0})
```

## Behavior and notes
- `JumpVelocity` is not a height but the speed at takeoff (cm/s). Height grows with the square of the speed, so 1.4 times the speed is almost twice the height. Raise it in small steps.
- `JumpEvent` sends an `entity`, not an `agent`. If you need to know who jumped, run one waiting function per player as above and keep the player as a parameter.
- A respawn gives the character a new body and undoes both the ban and the strength. `LimitJumps` would keep counting the old body, so cancel it and start it again on the new one. [fort_locomotion_component](../fort_locomotion_component/README.md) shows how to apply settings on every spawn.
- "Standard" in the table is the value read from the standard character in v44.00.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating jumping settings to drive Fortnite movement settings
fort_jump_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Initial vertical velocity applied when the pawn jumps, in cm/s.
    var<private> JumpVelocity<native><public>:float = external {}

    SetJumpVelocity<native><public>(NewJumpVelocity:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {3600.000000}}
    # The max time between jumps, sequencing through values in the JumpChainVelocityScalars.
    var<private> JumpChainInterval<native><public>:float = external {}

    SetJumpChainInterval<native><public>(NewJumpChainInterval:float)<transacts>:void

    @editable
    # Penalty applied to the `JumpVelocity` when jumping in quick succession. Index 0 is the first jump.
    var<private> JumpChainVelocityScalars<native><public>:[]float = external {}

    SetJumpChainVelocityScalars<native><public>(NewJumpChainVelocityScalars:[]float)<transacts>:void

    JumpEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `JumpVelocity` `@editable` | `float` | Speed at takeoff (cm/s, standard 550). |
| `JumpChainInterval` `@editable` | `float` | How close jumps must be to count as repeated (seconds, standard 1.0). |
| `JumpChainVelocityScalars` `@editable` | `[]float` | Strength multipliers for repeated jumps. The first element is the first jump. |
| `JumpEvent` | `listenable(entity)` | Signaled on each jump. |

## Functions
| Function | Description |
| --- | --- |
| `SetJumpVelocity` | Sets the takeoff speed (0 to 10000). |
| `SetJumpChainInterval` | Sets the interval for repeated jumps (0 to 3600 seconds). |
| `SetJumpChainVelocityScalars` | Replaces the whole array of multipliers. |
| `Enable` / `Disable` | Allows or forbids jumping. |
| `IsEnabled` | Succeeds while jumping is allowed. |

## Related
- [fort_boosted_jump_component](../fort_boosted_jump_component/README.md)
- [Character movement workarounds](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
- [learn: adjusting jumps](https://learn.gorosuke.net/en/component-docs/character/fort-jump-component/)

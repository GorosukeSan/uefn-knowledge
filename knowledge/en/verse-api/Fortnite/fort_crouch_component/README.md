# fort_crouch_component

> Summary: The component that sets crouched movement speeds and tells you when a character crouches or stands up.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it in a stealth game, to make crouching players harder to spot, or to slow them in a low passage.

## How to use it
This counts a character as hidden while it is crouching. The events arrive only at the moment of change, so keep the result in a variable for the guards to read.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

stealth_state := class:
    Body:entity
    var IsHidden<public>:logic = false

    # Spawn this when the player joins the game
    Watch<public>()<suspends>:void =
        if (Crouch := Body.GetComponent[fort_crouch_component]):
            Crouch.SetCrouchRunSpeed(180.0)
            loop:
                Crouch.EnterCrouchEvent.Await()
                set IsHidden = true
                Crouch.ExitCrouchEvent.Await()
                set IsHidden = false
```

### The three speeds
`CrouchRunSpeed` is the forward speed, because a character moving forward always counts as running. Changing only `CrouchWalkSpeed` does not change it. `CrouchJogSpeed` applies when not moving forward, such as backward, and moving sideways or backward applies a multiplier on top.

## Behavior and notes
- Standing speeds are not affected. The sideways and backward multipliers are also separate from those of [fort_locomotion_component](../fort_locomotion_component/README.md).
- `CrouchSpeed` and [SetCrouchSpeed](SetCrouchSpeed.md), used up to v43.12, were split into the three speeds in v44.00.
- The standard values were read from the standard character in v44.00. A respawn returns to them, and a waiting function keeps watching the old body. Create the object above again for the new body.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating crouch settings to drive Fortnite crouched movement
fort_crouch_component<native><public> := class<final_super><epic_internal>(component, enableable, fort_strafeable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while walking crouched, in cm/s.
    var<private> CrouchWalkSpeed<native><public>:float = external {}

    SetCrouchWalkSpeed<native><public>(NewCrouchWalkSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while jogging crouched, in cm/s. The character is always running when moving forward, so this applies when it isn't, such as backward.
    var<private> CrouchJogSpeed<native><public>:float = external {}

    SetCrouchJogSpeed<native><public>(NewCrouchJogSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while running crouched, in cm/s. By default, the character is always considered to be running when moving forward, so this is the forward crouched speed.
    var<private> CrouchRunSpeed<native><public>:float = external {}

    SetCrouchRunSpeed<native><public>(NewCrouchRunSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving sideways crouched.
    var SidewaysSpeedModifier<override><native>:float = external {}

    SetSidewaysSpeedModifier<native><override>(NewSidewaysSpeedModifier:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving backwards crouched.
    var BackwardSpeedModifier<override><native>:float = external {}

    SetBackwardSpeedModifier<native><override>(NewBackwardSpeedModifier:float)<transacts>:void

    EnterCrouchEvent<native><public>:listenable(entity) = external {}

    ExitCrouchEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CrouchRunSpeed` `@editable` | `float` | Forward speed while crouched (cm/s, standard 250). |
| `CrouchJogSpeed` `@editable` | `float` | Crouched speed when not moving forward (cm/s, standard 225). |
| `CrouchWalkSpeed` `@editable` | `float` | Crouched walking speed (cm/s, standard 200). |
| `SidewaysSpeedModifier` `@editable` | `float` | Multiplier while moving sideways (0 to 1, standard 0.8). |
| `BackwardSpeedModifier` `@editable` | `float` | Multiplier while moving backward (0 to 1, standard 0.65). |
| `EnterCrouchEvent` | `listenable(entity)` | Signaled when the character crouches. |
| `ExitCrouchEvent` | `listenable(entity)` | Signaled when the character stops crouching. |

## Functions
| Function | Description |
| --- | --- |
| `SetCrouchRunSpeed` / `SetCrouchJogSpeed` / `SetCrouchWalkSpeed` | Sets each speed (0 to 10000). |
| `SetSidewaysSpeedModifier` / `SetBackwardSpeedModifier` | Sets the sideways and backward multipliers. Values are clamped to 0 to 1. |
| `Enable` / `Disable` | Allows or forbids crouching. |
| `IsEnabled` | Succeeds while crouching is allowed. |
| [SetCrouchSpeed](SetCrouchSpeed.md) | Used up to v43.12. Removed in v44.00. |

## Related
- [fort_locomotion_component](../fort_locomotion_component/README.md)
- [learn: adjusting crouching](https://learn.gorosuke.net/en/component-docs/character/fort-crouch-component/)

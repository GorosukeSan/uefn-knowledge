# fort_skydive_component

> Summary: The component for skydiving: falling speeds and how well the character moves sideways.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it for a course of rings in the sky, or for a slow fall as if on the moon. Movement after the glider opens is in [fort_glide_component](../fort_glide_component/README.md).

If you only need players to float inside an area, you can place a [skydive_volume_device](../skydive_volume_device/README.md).

## How to use it
There are two ways of falling, each with its own settings: `FreeFall…` for an ordinary fall and `Diving…` for a steep dive. To slow players down, change both. Otherwise they can still fall fast by diving.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# A low-gravity island. Body is the character's entity
UseSlowFall<public>(Body:entity):void =
    if (Skydive := Body.GetComponent[fort_skydive_component]):
        Skydive.SetFreeFallTerminalVelocity(400.0)
        Skydive.SetDivingTerminalVelocity(900.0)
        # Let players move far sideways
        Skydive.SetFreeFallMaxLateralSpeed(1800.0)
```

Diving speed depends on the angle. Facing straight down gives `DivingTerminalVelocity`, and angles in between give a speed between the two values.

## Behavior and notes
- `Disable` prevents free fall, and the glider no longer opens either (v44.10). It can stop players from taking a shortcut by jumping off a tower.
- Write falling speeds as positive numbers. Setting `-4000.0` gave `0.0` in v44.00.
- `TerminalVelocity`, `MaxLateralSpeed` and `LateralFriction`, used up to v43.12, are gone. From v44.00 they are split into `FreeFall…` and `Diving…`.
- Players who join later or respawn do not have your settings, so apply them on every spawn ([how to](../fort_locomotion_component/README.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating free-fall descent with lateral steering and a capped fall speed
fort_skydive_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Maximum acceleration achievable while skydiving, in cm/s^2.
    var<private> MaxAcceleration<native><public>:float = external {}

    SetMaxAcceleration<native><public>(NewMaxAcceleration:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Horizontal friction applied while diving, damping lateral drift.
    var<private> DivingLateralFriction<native><public>:float = external {}

    SetDivingLateralFriction<native><public>(NewDivingLateralFriction:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum horizontal speed while diving, in cm/s.
    var<private> DivingMaxLateralSpeed<native><public>:float = external {}

    SetDivingMaxLateralSpeed<native><public>(NewDivingMaxLateralSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum downward speed while diving straight down, in cm/s. Blended with FreeFallTerminalVelocity by dive angle.
    var<private> DivingTerminalVelocity<native><public>:float = external {}

    SetDivingTerminalVelocity<native><public>(NewDivingTerminalVelocity:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Horizontal friction applied while free falling without diving, damping lateral drift.
    var<private> FreeFallLateralFriction<native><public>:float = external {}

    SetFreeFallLateralFriction<native><public>(NewFreeFallLateralFriction:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum horizontal speed while free falling without diving, in cm/s.
    var<private> FreeFallMaxLateralSpeed<native><public>:float = external {}

    SetFreeFallMaxLateralSpeed<native><public>(NewFreeFallMaxLateralSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum downward speed while free falling without diving, in cm/s.
    var<private> FreeFallTerminalVelocity<native><public>:float = external {}

    SetFreeFallTerminalVelocity<native><public>(NewFreeFallTerminalVelocity:float)<transacts>:void

    EnterSkydiveEvent<native><public>:listenable(entity) = external {}

    ExitSkydiveEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `FreeFallTerminalVelocity` `@editable` | `float` | Top speed in free fall (cm/s, standard 1200). |
| `FreeFallMaxLateralSpeed` `@editable` | `float` | Top horizontal speed in free fall (cm/s, standard 1200). |
| `FreeFallLateralFriction` `@editable` | `float` | Friction that damps sideways drift in free fall (1/s, standard 0.8). |
| `DivingTerminalVelocity` `@editable` | `float` | Top speed diving straight down (cm/s, standard 6000). |
| `DivingMaxLateralSpeed` `@editable` | `float` | Top horizontal speed while diving (cm/s, standard 2400). |
| `DivingLateralFriction` `@editable` | `float` | Friction that damps sideways drift while diving (1/s, standard 1.5). |
| `MaxAcceleration` `@editable` | `float` | Top acceleration while skydiving (cm/s², standard 4096). |
| `EnterSkydiveEvent` | `listenable(entity)` | Signaled when skydiving starts. |
| `ExitSkydiveEvent` | `listenable(entity)` | Signaled when skydiving ends. |

## Functions
| Function | Description |
| --- | --- |
| `SetFreeFallTerminalVelocity` / `SetDivingTerminalVelocity` | Sets the top falling speeds (0 to 10000). |
| `SetFreeFallMaxLateralSpeed` / `SetDivingMaxLateralSpeed` | Sets the top horizontal speeds (0 to 10000). |
| `SetFreeFallLateralFriction` / `SetDivingLateralFriction` | Sets the sideways friction (0 to 100). |
| `SetMaxAcceleration` | Sets the top acceleration (0 to 100000). |
| `Enable` / `Disable` | Allows or forbids skydiving. |
| `IsEnabled` | Succeeds while skydiving is allowed. |

## Related
- [fort_glide_component](../fort_glide_component/README.md)
- [Character movement workarounds](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
- [learn: adjusting skydiving](https://learn.gorosuke.net/en/component-docs/character/fort-skydive-component/)

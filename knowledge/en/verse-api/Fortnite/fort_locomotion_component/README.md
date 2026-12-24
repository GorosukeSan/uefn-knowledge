# fort_locomotion_component

> Summary: The component that sets how fast a character walks and runs, and how well it can steer in the air.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it to make a fast role, slow players in mud, or give more control in the air on an obstacle course.

For a boost that ends by itself, such as 1.5 times the speed for 3 seconds, [movement_modulator_device](../movement_modulator_device/README.md) is simpler because it restores the speed for you.

### One component per movement
Pick the one for the movement you want to change. They are all on the same character entity, and `Disable` stops that movement.

| Movement to change | Component |
| --- | --- |
| Walking and running speed, control in the air | This page |
| Sprint speed and energy | [fort_sprint_component](../fort_sprint_component/README.md) |
| Crouched movement | [fort_crouch_component](../fort_crouch_component/README.md) |
| Sliding | [fort_slide_component](../fort_slide_component/README.md) |
| Jump strength, forbidding jumps | [fort_jump_component](../fort_jump_component/README.md) |
| The long jump made by sprinting off a ledge | [fort_boosted_jump_component](../fort_boosted_jump_component/README.md) |
| Climbing onto high ledges | [fort_mantle_component](../fort_mantle_component/README.md) |
| Vaulting low obstacles at a run | [fort_hurdle_component](../fort_hurdle_component/README.md) |
| Facing direction, target lock | [fort_strafe_component](../fort_strafe_component/README.md) |
| Swimming | [fort_swim_component](../fort_swim_component/README.md) |
| Falling from the sky | [fort_skydive_component](../fort_skydive_component/README.md) |
| The glider | [fort_glide_component](../fort_glide_component/README.md) |
| Being downed and revived | [fort_down_but_not_out_component](../fort_down_but_not_out_component/README.md) |

## How to use it
It is on the character's entity, not on the `player`. This device makes everyone faster as a rule of the island.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

running_rule_device := class(creative_device):

    # Tells us when a player spawns again
    @editable
    TeamSettings:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    @editable
    RunSpeed:float = 700.0

    @editable
    AirControl:float = 1.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{TeamSettings.TeamMemberSpawnedEvent.Subscribe(OnSpawned)}
        # Players who appeared before the subscription
        for (Player : GetPlayspace().GetPlayers()):
            spawn{ApplyTo(Player)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnSpawned(Agent:agent):void =
        spawn{ApplyTo(Agent)}

    # The body may not be ready right after a respawn, so try up to 10 times, 0.1 seconds apart
    ApplyTo(Agent:agent)<suspends>:void =
        for (Try := 1..10):
            if:
                Character := Agent.GetFortCharacter[]
                Character.IsActive[]
                Locomotion := Character.GetEntity[].GetComponent[fort_locomotion_component]
            then:
                Locomotion.SetRunSpeed(RunSpeed)
                Locomotion.SetAirControl(AirControl)
                return
            Sleep(0.1)
```

When a player is eliminated and respawns, the character gets a new entity and your values are gone. That is why the example applies them on every spawn. The other movement components work the same way, so you can reuse this shape.

### Which speed to change
A character moving forward always counts as running, so `RunSpeed` is the one that makes players faster. `JogSpeed` applies when they are not moving forward, such as backward. The digest describes `WalkSpeed` as the minimum movement speed, so changing it alone does not change ordinary running.

`SidewaysSpeedModifier` and `BackwardSpeedModifier` multiply the speed sideways and backward. According to the digest they apply while jogging or running, not while walking. Lower `BackwardSpeedModifier` to make retreating while shooting a disadvantage.

### Changing it only inside an area
Remember the current value on entry and restore it on exit. Restoring a fixed number would erase changes made by other features. See [Faster inside an area](../../../uefn/06_Samples/SpeedZone.md) for the whole sample.

## Behavior and notes
- Values outside the range are clamped. In v44.00, setting a modifier to `-1.0` gave `0.0` and `3.0` gave `1.0`. Modifiers stop at `1.0`, so sideways and backward can never be faster than forward.
- You can read the values, but not change them with `set`. Use the `Set…` functions.
- `Disable` stops the movement this component handles. `Enable` and `Disable` cannot be called in a failure context such as an `if` condition. Check first, then call them in the body.
- The standard character did not have it in v43.12 but did in v44.00 and v44.10. An island whose project settings replace the character may not have it either, so always handle a failed `GetComponent[]`.
- "Standard" in the table is the value read from the standard character in v44.00.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating base movement capability: ground speeds and airborne directional control
fort_locomotion_component<native><public> := class<final_super><epic_internal>(component, fort_strafeable, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Minimum movement speed (cm/s) the character can move. Clamps at 0.0.
    var<private> WalkSpeed<native><public>:float = external {}

    SetWalkSpeed<native><public>(NewWalkSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while jogging, in cm/s. The character is always running when moving forward, so this applies when it isn't, such as backward.
    var<private> JogSpeed<native><public>:float = external {}

    SetJogSpeed<native><public>(NewJogSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while running, in cm/s. By default, the character is always considered to be running when moving forward, so this is the forward speed.
    var<private> RunSpeed<native><public>:float = external {}

    SetRunSpeed<native><public>(NewRunSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Sets the maximum acceleration, which is the rate of change of velocity.
    var<private> Acceleration<native><public>:float = external {}

    SetAcceleration<native><public>(NewAcceleration:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Degree of horizontal control, from 0.0 to 1.0, the character has while airborne.
    var<private> AirControl<native><public>:float = external {}

    SetAirControl<native><public>(NewAirControl:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving sideways.
    var SidewaysSpeedModifier<override><native>:float = external {}

    SetSidewaysSpeedModifier<native><override>(NewSidewaysSpeedModifier:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving backwards.
    var BackwardSpeedModifier<override><native>:float = external {}

    SetBackwardSpeedModifier<native><override>(NewBackwardSpeedModifier:float)<transacts>:void

    EnterInAirEvent<native><public>:listenable(entity) = external {}

    ExitInAirEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `RunSpeed` `@editable` | `float` | Forward speed (cm/s, standard 550). |
| `JogSpeed` `@editable` | `float` | Speed when not moving forward (cm/s, standard 350). |
| `WalkSpeed` `@editable` | `float` | Walking speed, the minimum movement speed (cm/s, standard 200). |
| `Acceleration` `@editable` | `float` | Maximum acceleration (cm/s², standard 700). |
| `AirControl` `@editable` | `float` | Control in the air (0 to 1, standard 0.95). |
| `SidewaysSpeedModifier` `@editable` | `float` | Multiplier while moving sideways (0 to 1, standard 0.8). |
| `BackwardSpeedModifier` `@editable` | `float` | Multiplier while moving backward (0 to 1, standard 0.65). |
| `EnterInAirEvent` | `listenable(entity)` | Signaled when the character leaves the ground. |
| `ExitInAirEvent` | `listenable(entity)` | Signaled when the character is back on the ground. |

## Functions
| Function | Description |
| --- | --- |
| `SetRunSpeed` / `SetJogSpeed` / `SetWalkSpeed` | Sets each speed (0 to 10000). |
| `SetAcceleration` | Sets the maximum acceleration (0 to 100000). |
| `SetAirControl` | Sets control in the air (0 to 1). |
| `SetSidewaysSpeedModifier` / `SetBackwardSpeedModifier` | Sets the sideways and backward multipliers (0 to 1). |
| `Enable` / `Disable` | Turns this movement on or off. |
| `IsEnabled` | Succeeds while it is enabled. |

## Related
- [Character movement workarounds](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
- [fort_sprint_component](../fort_sprint_component/README.md)
- [learn: walking and running](https://learn.gorosuke.net/en/component-docs/character/fort-locomotion-component/)

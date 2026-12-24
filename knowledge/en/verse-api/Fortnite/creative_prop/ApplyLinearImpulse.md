# creative_prop.ApplyLinearImpulse

> Summary: Launches a prop with one short push. Use it for one-time motion such as kicking a ball or blowing a crate away.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Apply a linear impulse to a ‘creative_prop’ with units in Newton*seconds. Will not do anything if physics is disabled.
ApplyLinearImpulse<native><public>(LinearImpulse:(/Verse.org/SpatialMath:)vector3):void
```

## How to use it
The unit is N·s, which is mass (kg) times the speed to add (m/s). Multiply by `GetMass` and a heavier prop still launches at the same speed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Launches the ball away from whoever presses the button
ball_launcher_device := class(creative_device):
    # Assign a prop that supports physics
    @editable
    Ball:creative_prop = creative_prop{}

    @editable
    LaunchButton:button_device = button_device{}

    # Launch speed in m/s
    @editable
    LaunchSpeed:float = 12.0

    OnBegin<override>()<suspends>:void =
        Ball.SetDynamic(true)
        if (Ball.GetDynamic()?):
            LaunchButton.InteractedWithEvent.Subscribe(OnPressed)
        else:
            Print("Physics does not move this prop")

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Away := Ball.GetGlobalTransform().Translation - Character.GetGlobalTransform().Translation
            Flat := vector3{Forward := Away.Forward, Left := Away.Left, Up := 0.0}
            # Fails here when standing right above, where there is no direction
            Direction := Flat.MakeUnitVector().IsFinite[]
        then:
            Launch := (Direction + vector3{Up := 0.5}) * LaunchSpeed
            Ball.ApplyLinearImpulse(Launch * Ball.GetMass())
```

`ApplyLinearImpulse` adds to the current velocity. To decide the direction anew, as when hitting back a rolling ball, set the velocity with `SetLinearVelocity`. To keep pushing, use `ApplyForce`.

## When nothing happens
On a prop without physics the call is ignored with no error. Read `GetDynamic` after `SetDynamic(true)`: if it is still `false`, physics does not work on it. Check that physics is enabled in the island settings and that the prop supports it.

## Continuous control
Adding the whole difference to a target speed as an impulse every frame overshoots, because the result arrives a little late. For steering, approach the target with an `ApplyForce` proportional to the difference ([how to write it](../../../uefn/04_Gameplay_Platform/PhysicsPropControl.md)).

## Related
- [creative_prop](README.md)
- [Moving physics props](../../../uefn/04_Gameplay_Platform/PhysicsPropControl.md)

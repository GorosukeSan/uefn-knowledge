# fort_character.SetLinearVelocity

> Summary: Sets the character's velocity directly, in m/s. It suits launches and knockback, but only works on islands with physics enabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled.
SetLinearVelocity<public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void
```

## Check physics first
On an island without physics nothing happens, and no error is reported. `ApplyLinearImpulse` and `ApplyForce` behave the same way. In v44.10, on an island with physics off in the island settings, `GetLinearVelocity()` stayed at 0 after setting a velocity and the position did not change.

To launch players without physics, use a `movement_modulator_device` ([jump pad sample](../../../uefn/06_Samples/JumpPad.md)). To move someone to a fixed place use [TeleportTo](TeleportTo.md), and to change run speed use [fort_locomotion_component](../fort_locomotion_component/README.md).

## How to use it
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Launches whoever presses the button, on an island with physics enabled
launch_button_device := class(creative_device):
    @editable
    LaunchButton:button_device = button_device{}

    # Upward speed in m/s
    @editable
    UpSpeed:float = 15.0

    OnBegin<override>()<suspends>:void =
        LaunchButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        spawn{Launch(Agent)}

    Launch(Agent:agent)<suspends>:void =
        if:
            Character := Agent.GetFortCharacter[]
            Start := Character.GetGlobalTransform()
            # Lift by 30 cm first so the ground does not hold the character back
            Character.TeleportTo[Start.Translation + vector3{Up := 30.0}, Character.GetGlobalViewTransform().Rotation]
        then:
            Character.SetLinearVelocity(vector3{Up := UpSpeed})
            Sleep(0.1)
            if (Character.GetLinearVelocity().Up <= 0.0):
                Print("Not launched. Check the island's physics setting")
```

The function reports no failure, so the code reads `GetLinearVelocity()` a moment later to see whether it worked. Note the two units in one function: velocity is in m/s, positions are in cm.

The lift matters most when throwing a grounded character sideways. In v44.10, 8 m/s forward stopped after about 20 cm from the ground, and moved about 1.8 m after a 50 cm lift.

## Choosing between the three
- `SetLinearVelocity` (m/s): discards the current velocity and replaces it. Good when a launch must reach the same height even if the player was falling.
- `ApplyLinearImpulse` (N·s): adds to the current velocity once. To change the velocity by 5 m/s, pass a direction multiplied by `5.0 * Character.GetMass()`.
- `ApplyForce` (N): a continuous push, like wind. Call it every frame for as long as it should push.

## Related
- [Movement workarounds](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
- [Controlling physics props](../../../uefn/04_Gameplay_Platform/PhysicsPropControl.md)

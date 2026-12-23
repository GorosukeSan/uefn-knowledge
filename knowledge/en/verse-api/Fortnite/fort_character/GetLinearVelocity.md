# fort_character.GetLinearVelocity

> Summary: Returns a ‘fort_character’s linear velocity in meters/second.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns a ‘fort_character’s linear velocity in meters/second.
GetLinearVelocity<public>()<reads>:(/Verse.org/SpatialMath:)vector3
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `GetLinearVelocity while standing still` → `standing=(L=0.000000,U=0.000000,F=0.000000)`
<!-- CHK:BEGIN -->
- v44.00: `TeleportTo 20 m up and let it fall` → the speed measured from position differences is about -1061cm/s, but GetLinearVelocity Up is about -8.6. Note: the falling speed could not be read as is

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` の線形速度をメートル/秒で返す。
getlinearvelocity_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetLinearVelocity()
            Print("GetLinearVelocity: {Value.Forward}, {Value.Left}, {Value.Up}")
```

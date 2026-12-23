# fort_character.GetViewLocation

> Summary: Returns the location where this `fort_character` is looking or aiming from.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns the location where this `fort_character` is looking or aiming from.
GetViewLocation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetViewLocation and the position of the character's entity` → `view=(X=-459.000000,Y=126.000000,Z=171.000000) entity=(L=-3.283064,U=102.849461,F=-245.795120)`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` が見ている、または狙っている位置を返す。
getviewlocation_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetViewLocation()
            Print("GetViewLocation: {Value.X}, {Value.Y}, {Value.Z}")
```

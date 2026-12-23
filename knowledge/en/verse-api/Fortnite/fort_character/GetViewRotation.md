# fort_character.GetViewRotation

> Summary: Returns the rotation where this `fort_character` is looking or aiming at.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns the rotation where this `fort_character` is looking or aiming at.
GetViewRotation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `GetViewLocation and the character's position` → `viewLoc=(X=-459.000000,Y=126.000000,Z=171.000000) charLoc=(X=-245.795120,Y=3.283064,Z=102.849461)`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; the forward directions of the Verse and UE versions match after mapping the axes, and also match the ray through the screen center): `Compare the view transform, the UE version of the view, and screen conversion` → match

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# カメラ（視点）の向きと位置。
getviewrotation_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetViewRotation()
            Print("GetViewRotation を取得した")
```

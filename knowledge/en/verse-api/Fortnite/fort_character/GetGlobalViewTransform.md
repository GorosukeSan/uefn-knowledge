# fort_character.GetGlobalViewTransform

> Summary: Returns the transform this `fort_character` is looking or aiming from, with identity scale.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the transform this `fort_character` is looking or aiming from, with identity scale.
GetGlobalViewTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- v44.00: `Compare the position of GetGlobalViewTransform with GetViewLocation (UE coordinates)` → `loc=(L=-126.000000,U=171.000000,F=-459.000000) viewLocUE=(X=-459.000000,Y=126.000000,Z=171.000000) scaleF=1.000000`
<!-- CHK:BEGIN -->
- v44.00: `Compare the view transform, the UE version of the view, and screen conversion` → match

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 視点の transform（/Verse.org/SpatialMath）。v44.00 で入った。
getglobalviewtransform_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetGlobalViewTransform()
            Print("GetGlobalViewTransform: {Value.Translation.Up}")
```

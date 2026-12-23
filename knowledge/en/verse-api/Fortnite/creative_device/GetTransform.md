# creative_device.GetTransform

> Summary: Returns the transform of the `creative_device` with units in cm.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the transform of the `creative_device` with units in cm.
GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Verified (v44.00, in the editor; after SetGlobalTransform, GetTransform and GetGlobalTransform moved by the same amount): `Positions from GetTransform (Temporary) and GetGlobalTransform (Verse.org)` → `temp=(0.000000,0.000000,0.000000) verse=(L=0.000000,U=0.000000,F=0.000000) scaleX=1.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# トランスフォームを返す。
gettransform_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Transform := Self.GetTransform()
        Print("高さ: {Transform.Translation.Z}")
```

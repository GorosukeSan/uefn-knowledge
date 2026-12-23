# positional.GetGlobalTransform

> Summary: Returns the transform of the object.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Returns the transform of the object.
GetGlobalTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; the values on the UnrealEngine side and the Verse side match after mapping the axes, for 3 things: a character, a prop and a device): `GetTransform (X forward, Y right, Z up) and GetGlobalTransform (Left, Up, Forward) for three kinds taken as positional (character, prop, device)` → `char old=(-245.795120,3.283064,102.849460) verse=(L=-3.283064,U=102.849460,F=-245.795120) | prop old=(8600.000000,3000.000000,0.000000) verse=(L=-3000.000000,U=0.000000,F=8600.000000) | device old=(5800.000000,4200.000000,0.000000) verse=(L=-4200.000000,U=0.000000,F=5800.000000)`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /UnrealEngine.com/Temporary/Diagnostics }

getglobaltransform_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Transform := GetGlobalTransform()
        Print("グローバル位置 Left={Transform.Translation.Left}")
```

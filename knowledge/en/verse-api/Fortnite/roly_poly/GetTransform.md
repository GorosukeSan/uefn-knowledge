# roly_poly.GetTransform

> Summary: Returns the transform of the Roly Poly
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the transform of the Roly Poly
GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Verified (v44.00, in the editor; GetTransform on the UnrealEngine side and the Verse side match after mapping the axes, and also match the spawner position): `SetFrightened(true) → 3 seconds → SetFrightened(false) → 3 seconds: FrightenEvent and SootheEvent (spawner side) and GetTransform (near the spawner?) → Dismiss → GetActiveRolyPoly` → `roly=(6600.000000,4200.000000,22.928784) spawner=(6600.000000,4200.000000,0.000000) old=(6600.000000,4200.000000,22.928784) verse=(L=-4200.000000,U=22.928784,F=6600.000000) | after true ev=fright | after false ev=fright,soothe | disable active=0`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettransform_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Transform := Poly.GetTransform()
            Print("位置 X={Transform.Translation.X}")
```

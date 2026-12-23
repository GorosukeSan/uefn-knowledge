# creative_object.SetGlobalTransform

> Summary: Sets the global transform of this object.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the global transform of this object.
SetGlobalTransform<public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): on a derived creative_device (the test device itself), `SetGlobalTransform(Forward+70) → GetGlobalTransform and GetTransform → put it back` → `dF=70.000000 tempMoved=70.000000,0.000000 back=0.000000` (not verified on creative_object itself)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 小道具のグローバルのトランスフォームを 100cm 持ち上げる。
setglobaltransform_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Transform := Prop.GetGlobalTransform()
        Raised := transform{Translation := Transform.Translation + vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, Rotation := Transform.Rotation, Scale := Transform.Scale}
        Prop.SetGlobalTransform(Raised)
```

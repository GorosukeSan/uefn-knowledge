# creative_device.SetGlobalTransform

> Summary: Sets the global transform of this device.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the global transform of this device.
SetGlobalTransform<public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; change checked with both GetGlobalTransform and GetTransform): `SetGlobalTransform(Forward+70) → GetGlobalTransform and GetTransform → put it back` → `dF=70.000000 tempMoved=70.000000,0.000000 back=0.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# グローバルのトランスフォームを設定する。
setglobaltransform_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Transform := Self.GetGlobalTransform()
        Raised := transform{Translation := Transform.Translation + vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, Rotation := Transform.Rotation, Scale := Transform.Scale}
        Self.SetGlobalTransform(Raised)
```

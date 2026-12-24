# creative_object.SetGlobalTransform

> Summary: Sets the global transform of this object.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the global transform of this object.
SetGlobalTransform<public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: on a derived creative_device (the test device itself), `SetGlobalTransform(Forward+70) → GetGlobalTransform and GetTransform → put it back` → `dF=70.000000 tempMoved=70.000000,0.000000 back=0.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Lifts the prop's global transform by 100cm.
setglobaltransform_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Transform := Prop.GetGlobalTransform()
        Raised := transform{Translation := Transform.Translation + vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, Rotation := Transform.Rotation, Scale := Transform.Scale}
        Prop.SetGlobalTransform(Raised)
```

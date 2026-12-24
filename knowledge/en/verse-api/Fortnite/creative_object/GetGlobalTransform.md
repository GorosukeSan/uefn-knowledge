# creative_object.GetGlobalTransform

> Summary: Gets the global transform of this object.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gets the global transform of this object.
GetGlobalTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: on a derived creative_device (the test device itself), `Positions from GetTransform (Temporary) and GetGlobalTransform (Verse.org)` → `temp=(0.000000,0.000000,0.000000) verse=(L=0.000000,U=0.000000,F=0.000000)`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the global transform.
getglobaltransform_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Transform := Prop.GetGlobalTransform()
        Print("Height: {Transform.Translation.Up}")
```

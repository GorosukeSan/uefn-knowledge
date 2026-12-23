# creative_prop.GetAngularVelocity

> Summary: Returns a ‘creative_prop’s angular velocity in radians/second.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns a ‘creative_prop’s angular velocity in radians/second.
GetAngularVelocity<native><public>()<reads>:(/Verse.org/SpatialMath:)vector3
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `SetAngularVelocity(Up axis 3.0) → GetAngularVelocity after 0.05 seconds and the change of orientation` → `w=(L=0.000000,U=0.000000,F=0.000000) rot0={Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000} rot1={Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000}`

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `creative_prop` の角速度をラジアン/秒で返す。
getangularvelocity_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Value := Prop.GetAngularVelocity()
        Print("GetAngularVelocity: {Value.Forward}, {Value.Left}, {Value.Up}")
```

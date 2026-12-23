# creative_prop.GetLinearVelocity

> Summary: Returns a ‘creative_prop’s linear velocity in meters/second.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns a ‘creative_prop’s linear velocity in meters/second.
GetLinearVelocity<native><public>()<reads>:(/Verse.org/SpatialMath:)vector3
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `SetLinearVelocity(up 800) → GetLinearVelocity after 0.05 seconds and the height gained in 0.2 seconds` → `v=(L=0.000000,U=0.000000,F=0.000000) rose=0.000000`

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `creative_prop` の線形速度をメートル/秒で返す。
getlinearvelocity_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Value := Prop.GetLinearVelocity()
        Print("GetLinearVelocity: {Value.Forward}, {Value.Left}, {Value.Up}")
```

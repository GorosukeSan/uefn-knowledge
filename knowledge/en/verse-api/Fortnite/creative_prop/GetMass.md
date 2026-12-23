# creative_prop.GetMass

> Summary: Returns a ‘creative_prop’s mass in kilograms.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns a ‘creative_prop’s mass in kilograms.
GetMass<native><public>()<reads>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Default of GetDynamic and GetMass → TeleportTo 2m up → SetDynamic(true) → GetDynamic and the height fallen in 1 second` → `valid=1 dynamic0=0 mass=38.841908 set->dynamic=0 fell=0.000000`

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `creative_prop` の質量をキログラムで返す。
getmass_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Value := Prop.GetMass()
        Print("GetMass の値: {Value}")
```

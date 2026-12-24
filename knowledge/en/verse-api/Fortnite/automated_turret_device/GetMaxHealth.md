# automated_turret_device.GetMaxHealth

> Summary: automated_turret_device.GetMaxHealth
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
GetMaxHealth<override>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `GetMaxHealth` → `2000.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the maximum health.
getmaxhealth_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetMaxHealth()
        Print("GetMaxHealth value: {Value}")
```

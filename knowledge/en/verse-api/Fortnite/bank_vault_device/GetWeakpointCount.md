# bank_vault_device.GetWeakpointCount

> Summary: Gets the total number of weakpoints.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gets the total number of weakpoints.
GetWeakpointCount<override>():int = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `GetWeakpointCount` → `5`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the total number of weak points.
getweakpointcount_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetWeakpointCount()
        Print("GetWeakpointCount value: {Value}")
```

# bank_vault_device.GetActiveWeakpointHealth

> Summary: Get active weakpoint's health. If there is no active weakpoint, returns false.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Get active weakpoint's health. If there is no active weakpoint, returns false.
GetActiveWeakpointHealth<override>()<transacts><decides>:float = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `GetActiveWeakpointHealth[] before StartSequence, after 1 second, and after 2 seconds` → `beforeStart=none 1s=750.000000 2s=750.000000`
<!-- CHK:BEGIN -->

## Notes
- Health stayed at 750 both 1 second and 2 seconds after StartSequence; it did not decrease.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the health of the current weak point. Fails if there is none.
getactiveweakpointhealth_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}

    OnBegin<override>()<suspends>:void =
        if (Value := Target.GetActiveWeakpointHealth[]):
            Print("GetActiveWeakpointHealth result: {Value}")
        else:
            Print("GetActiveWeakpointHealth failed")
```

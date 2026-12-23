# bank_vault_device.GetActiveWeakpointHealth

> Summary: Get active weakpoint's health. If there is no active weakpoint, returns false.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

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
- Partially verified (v44.00, in the editor): `GetActiveWeakpointHealth[] before StartSequence, after 1 second, and after 2 seconds` → `beforeStart=none 1s=750.000000 2s=750.000000`
<!-- CHK:BEGIN -->

## Notes
- Health stayed at 750 both 1 second and 2 seconds after StartSequence; it did not decrease.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 今の弱点の体力を返す。無ければ失敗。
getactiveweakpointhealth_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}

    OnBegin<override>()<suspends>:void =
        if (Value := Target.GetActiveWeakpointHealth[]):
            Print("GetActiveWeakpointHealth の結果: {Value}")
        else:
            Print("GetActiveWeakpointHealth が失敗した")
```

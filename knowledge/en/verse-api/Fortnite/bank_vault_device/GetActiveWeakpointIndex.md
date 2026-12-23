# bank_vault_device.GetActiveWeakpointIndex

> Summary: Gets the active weakpoint's index starting at `0`, regardless of device's enabled state. Returns false if there is no active weakpoint, such as when the sequence is not active or directly after a weakpoint is destroyed.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gets the active weakpoint's index starting at `0`, regardless of device's enabled state. Returns false if there is no active weakpoint, such as when the sequence is not active or directly after a weakpoint is destroyed.
GetActiveWeakpointIndex<override>()<transacts><decides>:int = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetActiveWeakpointIndex[] before and after StartSequence` → `beforeStart=none afterStart=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 今の弱点の番号（0 から）を返す。無ければ失敗。
getactiveweakpointindex_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}

    OnBegin<override>()<suspends>:void =
        if (Value := Target.GetActiveWeakpointIndex[]):
            Print("GetActiveWeakpointIndex の結果: {Value}")
        else:
            Print("GetActiveWeakpointIndex が失敗した")
```

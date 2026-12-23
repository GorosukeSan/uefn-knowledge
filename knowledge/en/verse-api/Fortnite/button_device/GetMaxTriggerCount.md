# button_device.GetMaxTriggerCount

> Summary: Returns the maximum amount of times this button can be interacted with before it will be disabled. * `GetTriggerMaxCount` will be between `0` and `10000`. * `0` indicates no limit on trigger count.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the maximum amount of times this button can be interacted with before it will be disabled.
# * `GetTriggerMaxCount` will be between `0` and `10000`.
# * `0` indicates no limit on trigger count.
GetMaxTriggerCount<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; read back with both GetMaxTriggerCount and GetTriggerCountRemaining, including negative values): `The getter at default / after SetMaxTriggerCount(3) / after (-5)` → `max0=0 remain0=0 max3=3 remain3=3 maxNeg=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボタンが無効になるまでに操作できる最大回数を返す。`0` から `10000` の範囲で、`0` は無制限。
getmaxtriggercount_example := class(creative_device):
    @editable
    Target:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetMaxTriggerCount()
        Print("GetMaxTriggerCount の値: {Value}")
```

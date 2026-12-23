# button_device.GetTriggerCountRemaining

> Summary: Returns the number of times that this button can still be interacted with before it will be disabled. Will return `0` if `GetMaxTriggerCount` is unlimited.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the number of times that this button can still be interacted with before it will be disabled. Will return `0` if `GetMaxTriggerCount` is unlimited.
GetTriggerCountRemaining<public>()<transacts>:int = external {}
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

# ボタンが無効になるまでにあと何回操作できるかを返す。最大回数が無制限なら `0` を返す。
gettriggercountremaining_example := class(creative_device):
    @editable
    Target:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetTriggerCountRemaining()
        Print("GetTriggerCountRemaining の値: {Value}")
```

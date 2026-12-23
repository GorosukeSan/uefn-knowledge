# button_device.SetMaxTriggerCount

> Summary: Sets the maximum amount of times this button can be interacted with before it will be disabled. * `MaxCount` must be between `0` and `10000`. * `0` indicates no limit on trigger count.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the maximum amount of times this button can be interacted with before it will be disabled.
# * `MaxCount` must be between `0` and `10000`.
# * `0` indicates no limit on trigger count.
SetMaxTriggerCount<public>(MaxCount:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; read back with both GetMaxTriggerCount and GetTriggerCountRemaining, including negative values): `The getter at default / after SetMaxTriggerCount(3) / after (-5)` → `max0=0 remain0=0 max3=3 remain3=3 maxNeg=0`
<!-- CHK:BEGIN -->

## Notes
- `MaxCount` is 0 to 10000

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ボタンが無効になるまでに操作できる最大回数を設定する。
setmaxtriggercount_example := class(creative_device):
    @editable
    Target:button_device = button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetMaxTriggerCount(3)
```

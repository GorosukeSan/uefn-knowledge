# lock_device.ToggleOpened

> Summary: Toggles between `Open` and `Close`. `Agent` is the instigator of the action.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `Open` and `Close`. `Agent` is the instigator of the action.
ToggleOpened<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 開くと閉じるを切り替える。`Agent`は操作の実行者。
toggleopened_example := class(creative_device):
    @editable
    Target:lock_device = lock_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ToggleOpened(Agent)
```

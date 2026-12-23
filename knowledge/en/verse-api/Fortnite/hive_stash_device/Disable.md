# hive_stash_device.Disable

> Summary: Disable the device, preventing players from interacting with it. Changes to health and state, such as those caused by damage, can still be applied.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disable the device, preventing players from interacting with it. Changes to health and state, such as those caused by damage, can still be applied.
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスを無効にし、プレイヤーが操作できないようにする。ダメージによる体力や状態の変化は引き続き適用される。
disable_example := class(creative_device):
    @editable
    Target:hive_stash_device = hive_stash_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```

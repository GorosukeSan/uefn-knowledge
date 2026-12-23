# lock_device.ToggleLocked

> Summary: Toggles between `Lock` and `Unlock`. `Agent` is the instigator of the action.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `Lock` and `Unlock`. `Agent` is the instigator of the action.
ToggleLocked<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ロックとアンロックを切り替える。`Agent`は操作の実行者。
togglelocked_example := class(creative_device):
    @editable
    Target:lock_device = lock_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ToggleLocked(Agent)
```

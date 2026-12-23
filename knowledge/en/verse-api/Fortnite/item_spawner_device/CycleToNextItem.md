# item_spawner_device.CycleToNextItem

> Summary: Cycles device to next configured item.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Cycles device to next configured item.
CycleToNextItem<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SpawnItem → CycleToNextItem → SpawnItem` → `no error`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 設定されている次のアイテムに切り替える。
cycletonextitem_example := class(creative_device):
    @editable
    Target:item_spawner_device = item_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.CycleToNextItem()
```

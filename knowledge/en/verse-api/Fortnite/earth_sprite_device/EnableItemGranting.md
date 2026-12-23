# earth_sprite_device.EnableItemGranting

> Summary: Enable the device's ability to grant items.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enable the device's ability to grant items.
EnableItemGranting<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# アイテムを付与する機能を有効にする。
enableitemgranting_example := class(creative_device):
    @editable
    Target:earth_sprite_device = earth_sprite_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.EnableItemGranting()
```

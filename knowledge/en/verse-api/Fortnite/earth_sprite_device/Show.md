# earth_sprite_device.Show

> Summary: Makes the Earth Sprite visible.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Makes the Earth Sprite visible.
Show<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Earth Sprite を見えるようにする。
show_example := class(creative_device):
    @editable
    Target:earth_sprite_device = earth_sprite_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Show()
```

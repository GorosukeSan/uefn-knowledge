# grind_rail_device.Enable

> Summary: Enables this device, letting players grind on the rail.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables this device, letting players grind on the rail.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを有効にし、プレイヤーがレールでグラインドできるようにする。
enable_example := class(creative_device):
    @editable
    Target:grind_rail_device = grind_rail_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```

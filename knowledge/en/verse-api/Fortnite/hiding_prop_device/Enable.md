# hiding_prop_device.Enable

> Summary: Enable this device. When this device is enabled, it can be interacted with.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enable this device.
# When this device is enabled, it can be interacted with.
Enable<override>():void = external {}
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

# このデバイスを有効にする。有効の間は操作できる。
enable_example := class(creative_device):
    @editable
    Target:hiding_prop_device = hiding_prop_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```

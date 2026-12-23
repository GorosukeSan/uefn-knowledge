# dance_mannequin_device.ActivatePreset2

> Summary: Activates the hologram using *Preset 2* options.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Activates the hologram using *Preset 2* options.
ActivatePreset2<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# *Preset 2* の設定でホログラムを有効にする。
activatepreset2_example := class(creative_device):
    @editable
    Target:dance_mannequin_device = dance_mannequin_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ActivatePreset2()
```

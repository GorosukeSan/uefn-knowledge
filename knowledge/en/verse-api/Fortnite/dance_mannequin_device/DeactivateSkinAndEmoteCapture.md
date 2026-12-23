# dance_mannequin_device.DeactivateSkinAndEmoteCapture

> Summary: Deactivates the hologram.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Deactivates the hologram.
DeactivateSkinAndEmoteCapture<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ホログラムを無効にする。
deactivateskinandemotecapture_example := class(creative_device):
    @editable
    Target:dance_mannequin_device = dance_mannequin_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DeactivateSkinAndEmoteCapture()
```

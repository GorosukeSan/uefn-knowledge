# dance_mannequin_device.ActivateSkinAndEmoteCapture

> Summary: Activates the hologram using `Agent`'s skin and emotes.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Activates the hologram using `Agent`'s skin and emotes.
ActivateSkinAndEmoteCapture<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` のスキンとエモートでホログラムを有効にする。
activateskinandemotecapture_example := class(creative_device):
    @editable
    Target:dance_mannequin_device = dance_mannequin_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ActivateSkinAndEmoteCapture(Agent)
```

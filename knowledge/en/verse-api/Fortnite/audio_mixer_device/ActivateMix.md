# audio_mixer_device.ActivateMix

> Summary: Activates the mix set on the audio mixer.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Activates the mix set on the audio mixer.
ActivateMix<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# オーディオミキサーに設定されたミックスを有効にする。
activatemix_example := class(creative_device):
    @editable
    Target:audio_mixer_device = audio_mixer_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ActivateMix()
```

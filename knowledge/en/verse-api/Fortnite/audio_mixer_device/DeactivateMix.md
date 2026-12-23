# audio_mixer_device.DeactivateMix

> Summary: Deactivates the mix set on the audio mixer.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Deactivates the mix set on the audio mixer.
DeactivateMix<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# オーディオミキサーに設定されたミックスを無効にする。
deactivatemix_example := class(creative_device):
    @editable
    Target:audio_mixer_device = audio_mixer_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DeactivateMix()
```

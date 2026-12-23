# animated_mesh_device.PlayReverse

> Summary: Starts or resumes reverse playback of the animation.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts or resumes reverse playback of the animation.
PlayReverse<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# アニメーションの逆再生を開始、または再開する。
playreverse_example := class(creative_device):
    @editable
    Target:animated_mesh_device = animated_mesh_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.PlayReverse()
```

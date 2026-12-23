# grind_rail_device.Hide

> Summary: Hides the track. Players can still grind on the track if it is enabled.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hides the track. Players can still grind on the track if it is enabled.
Hide<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# トラックを非表示にする。有効な間はプレイヤーはトラック上でグラインドできる。
hide_example := class(creative_device):
    @editable
    Target:grind_rail_device = grind_rail_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Hide()
```

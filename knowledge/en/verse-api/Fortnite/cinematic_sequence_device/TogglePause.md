# cinematic_sequence_device.TogglePause

> Summary: Toggles between `Play` and `Stop`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `Play` and `Stop`.
TogglePause<public>():void = external {}

# Toggles between `Play` and `Stop`. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
TogglePause<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play → TogglePause → 0.3 seconds → TogglePause → 0.3 seconds` → `toggle1=NaN->NaN (0.3s) toggle2 after0.3s=NaN`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Play` と `Stop` を切り替える。`Agent` を指定するオーバーロードもある。
togglepause_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.TogglePause()
```

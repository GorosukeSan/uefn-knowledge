# cinematic_sequence_device.SetPlayRate

> Summary: Set the playback rate of the sequence.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the playback rate of the sequence.
SetPlayRate<public>(PlayRate:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetPlayRate(2.0) → GetPlayRate, then restore` → `before=1.000000 after=2.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# シーケンスの再生速度を設定する。
setplayrate_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetPlayRate(1.5)
```

# cinematic_sequence_device.SetPlaybackFrame

> Summary: Set the playback position (in frames) of the sequence.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the playback position (in frames) of the sequence.
SetPlaybackFrame<public>(PlaybackFrame:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetPlaybackFrame(30) → frame and seconds` → `set30: time=NaN frame=0 rate=1.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# シーケンスの再生位置をフレーム数で設定する。
setplaybackframe_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetPlaybackFrame(30)
```

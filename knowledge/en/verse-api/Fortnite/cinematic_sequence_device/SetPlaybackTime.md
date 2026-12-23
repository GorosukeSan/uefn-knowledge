# cinematic_sequence_device.SetPlaybackTime

> Summary: Set the playback position (in time/seconds) of the sequence.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the playback position (in time/seconds) of the sequence.
SetPlaybackTime<public>(PlaybackTime:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetPlaybackTime(0.5) / (9999) → position` → `set0.5: time=NaN frame=0 rate=1.000000 | set9999 -> NaN (length=0.000000)`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# シーケンスの再生位置を秒で設定する。
setplaybacktime_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetPlaybackTime(2.0)
```

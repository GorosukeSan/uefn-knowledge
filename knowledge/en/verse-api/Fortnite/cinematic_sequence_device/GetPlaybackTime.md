# cinematic_sequence_device.GetPlaybackTime

> Summary: Returns the playback position (in time/seconds) of the sequence.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the playback position (in time/seconds) of the sequence.
GetPlaybackTime<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPlaybackTime` → `NaN`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# シーケンスの再生位置を秒で返す。
getplaybacktime_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetPlaybackTime()
        Print("GetPlaybackTime の値: {Value}")
```

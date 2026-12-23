# cinematic_sequence_device.GetPlayRate

> Summary: Returns the playback rate of the sequence.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the playback rate of the sequence.
GetPlayRate<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPlayRate` → `1.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# シーケンスの再生速度を返す。
getplayrate_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetPlayRate()
        Print("GetPlayRate の値: {Value}")
```

# cinematic_sequence_device.GetPlayRate

> Summary: Returns the playback rate of the sequence.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the playback rate of the sequence.
GetPlayRate<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetPlayRate` → `1.000000`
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

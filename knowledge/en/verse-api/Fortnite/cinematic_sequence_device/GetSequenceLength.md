# cinematic_sequence_device.GetSequenceLength

> Summary: Returns the total length (in seconds) of the sequence.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the total length (in seconds) of the sequence.
GetSequenceLength<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSequenceLength` → `0.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# シーケンスの全長を秒で返す。
getsequencelength_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetSequenceLength()
        Print("GetSequenceLength の値: {Value}")
```

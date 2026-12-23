# water_device.BeginVerticalEmptying

> Summary: Starts vertically emptying the water in the volume.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts vertically emptying the water in the volume.
BeginVerticalEmptying<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Emptying → 8 seconds → Filling → 8 seconds → Emptying → Stop → Resume → Disable → Filling → Enable → Reset. Running totals of events` → `| empty8: enter=0 exit=0 filled=0 emptied=1 | fill8: enter=0 exit=0 filled=1 emptied=1 | empty: enter=0 exit=0 filled=1 emptied=2 | stop: enter=0 exit=0 filled=1 emptied=2 | resume: enter=0 exit=0 filled=1 emptied=2 | offFill: enter=0 exit=0 filled=1 emptied=2 | on: enter=0 exit=0 filled=1 emptied=2 | reset: enter=0 exit=0 filled=1 emptied=2 `
- Partially verified (v44.00, in the editor): called from a full state, at the default size VerticalEmptyingCompletedEvent fired within 1 second (2nd time).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

beginverticalemptying_example := class(creative_device):
    @editable
    Device:water_device = water_device{}

    OnBegin<override>()<suspends>:void =
        Device.BeginVerticalEmptying()
```

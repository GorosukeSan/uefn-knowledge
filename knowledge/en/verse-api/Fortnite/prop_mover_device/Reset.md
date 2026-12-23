# prop_mover_device.Reset

> Summary: Moves the prop to its original position.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Moves the prop to its original position.
(/Fortnite.com/Devices/prop_mover_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Begin → 0.3 seconds → Reverse → Advance → End → Reset → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Begin → 1 second → End → Disable → Begin → Enable → Begin → Reverse → Advance → Reset. Running totals of events after each step` → `| begin: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | end: en=0 dis=0 began=0 ended=0 fin=0 mode=0 | disable: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | beginWhileOff: en=0 dis=1 began=0 ended=0 fin=0 mode=0 | enable: en=1 dis=1 began=0 ended=0 fin=0 mode=0 | begin2: en=1 dis=1 began=0 ended=0 fin=0 mode=0 | reverse: en=1 dis=1 began=0 ended=0 fin=0 mode=1 | advance: en=1 dis=1 began=0 ended=0 fin=0 mode=2 | reset: en=1 dis=1 began=0 ended=0 fin=0 mode=2 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Device:prop_mover_device = prop_mover_device{}

    OnBegin<override>()<suspends>:void =
        # プロップを元の位置に戻す。
        Device.Reset()
```

# radio_device.Play

> Summary: Starts playing audio from this device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts playing audio from this device.
Play<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Register(P) → Play → 0.3 seconds → Stop → Hide → Show → Unregister(P) → UnregisterAll` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

play_example := class(creative_device):
    @editable
    Device:radio_device = radio_device{}

    OnBegin<override>()<suspends>:void =
        Device.Play()
```

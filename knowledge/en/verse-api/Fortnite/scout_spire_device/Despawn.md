# scout_spire_device.Despawn

> Summary: Hides the spire immediately without playing any vfx * Does nothing if the Spire is already destroyed or despawned.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hides the spire immediately without playing any vfx
# * Does nothing if the Spire is already destroyed or despawned.
Despawn<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

despawn_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        # エフェクトなしでスパイアを消す。
        Device.Despawn()
```

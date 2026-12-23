# spire_spike_device.Despawn

> Summary: Despawns the Spire Spike. It will not drop loot.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Despawns the Spire Spike. It will not drop loot.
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
    Device:spire_spike_device = spire_spike_device{}

    OnBegin<override>()<suspends>:void =
        # ルートを落とさずに消す。
        Device.Despawn()
```

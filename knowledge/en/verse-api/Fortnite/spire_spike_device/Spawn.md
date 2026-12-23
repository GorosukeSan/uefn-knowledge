# spire_spike_device.Spawn

> Summary: Spawn the Spire Spike. Resets CurrentHealth back to max health. Resets any timers currently active.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawn the Spire Spike. Resets CurrentHealth back to max health. Resets any timers currently active.
Spawn<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_example := class(creative_device):
    @editable
    Device:spire_spike_device = spire_spike_device{}

    OnBegin<override>()<suspends>:void =
        Device.Spawn()
```

# spire_spike_device.IsSpawned

> Summary: Returns if Spire Spike is currently spawned.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns if Spire Spike is currently spawned.
IsSpawned<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isspawned_example := class(creative_device):
    @editable
    Device:spire_spike_device = spire_spike_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsSpawned[]):
            Print("スポーンしている")
        else:
            Print("スポーンしていない")
```

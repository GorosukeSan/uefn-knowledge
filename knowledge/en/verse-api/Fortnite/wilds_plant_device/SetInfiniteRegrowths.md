# wilds_plant_device.SetInfiniteRegrowths

> Summary: Sets whether the plant can always regrow after launching a projectile or being destroyed.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets whether the plant can always regrow after launching a projectile or being destroyed.
SetInfiniteRegrowths<public>(InfiniteRegrowths:logic):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setinfiniteregrowths_example := class(creative_device):
    @editable
    Device:wilds_plant_device = wilds_plant_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetInfiniteRegrowths(true)
```

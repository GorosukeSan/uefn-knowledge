# powerup_device.ClearForAll

> Summary: Removes the powerup effect without an agent reference. Requires *Apply To* set to *All Players*.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the powerup effect without an agent reference.
# Requires *Apply To* set to *All Players*.
ClearForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Available only when *Apply To* is *All Players*.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

clearforall_example := class(creative_device):
    @editable
    Device:health_powerup_device = health_powerup_device{}

    OnBegin<override>()<suspends>:void =
        # Apply To が All Players のときだけ使える。
        Device.ClearForAll()
```

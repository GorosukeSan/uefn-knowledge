# overlord_spire_device.IsActivated

> Summary: If this Spire is currently activated. * Succeeds if activated. Fails if deactivated * An activated will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# If this Spire is currently activated.
# * Succeeds if activated. Fails if deactivated
# * An activated will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
IsActivated<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `IsActivated[] with activation distance 0` → `false`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isactivated_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsActivated[]):
            Print("The spire is activated")
        else:
            Print("The spire is deactivated")
```

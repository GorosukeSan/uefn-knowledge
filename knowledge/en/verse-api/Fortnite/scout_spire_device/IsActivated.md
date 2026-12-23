# scout_spire_device.IsActivated

> Summary: If this Spire is currently activated. * Succeeds if activated. Fails if deactivated * An activated Spire will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# If this Spire is currently activated.
# * Succeeds if activated. Fails if deactivated
# * An activated Spire will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
IsActivated<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isactivated_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsActivated[]):
            Print("スパイアは起動中")
        else:
            Print("スパイアは停止中")
```

# overlord_spire_device.IsDestroyed

> Summary: Succeeds if this Spire's health has reached 0. Fails otherwise
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if this Spire's health has reached 0. Fails otherwise
IsDestroyed<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `IsDestroyed[]` → `false`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isdestroyed_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsDestroyed[]):
            Print("Destroyed")
        else:
            Print("Not destroyed")
```

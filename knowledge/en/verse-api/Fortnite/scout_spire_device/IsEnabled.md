# scout_spire_device.IsEnabled

> Summary: Succeeds if the Spire is enabled and fails if it is disabled. * While disabled, the Spire is inactive: it will not react to players or take damage. * If the Spire is currently despawned, this function instead reports the enabled state the Spire will have the next time it is spawned.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the Spire is enabled and fails if it is disabled.
# * While disabled, the Spire is inactive: it will not react to players or take damage.
# * If the Spire is currently despawned, this function instead reports the enabled state the Spire will have the next time it is spawned.
IsEnabled<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- While despawned, returns the enabled state it will have the next time it spawns.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabled_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsEnabled[]):
            Print("デバイスは有効")
        else:
            Print("デバイスは無効")
```

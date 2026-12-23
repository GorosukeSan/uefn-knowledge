# tracker_device.LoadForAll

> Summary: Loads tracked progress for all valid `agent`s. Only valid if *Use Persistence* is set to *Use*.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Loads tracked progress for all valid `agent`s. Only valid if *Use Persistence* is set to *Use*.
LoadForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Effective only when *Use Persistence* is *Use*.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

loadforall_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}

    OnBegin<override>()<suspends>:void =
        Device.LoadForAll()
```

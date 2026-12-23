# skilled_interaction_device.ClearQueue

> Summary: Clears the queue of all `agent`(s). Returns an array of all the players that were still in the queue.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Clears the queue of all `agent`(s).
# Returns an array of all the players that were still in the queue.
ClearQueue<public>():[]agent = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

clearqueue_example := class(creative_device):
    @editable
    Device:skilled_interaction_device = skilled_interaction_device{}

    OnBegin<override>()<suspends>:void =
        Removed := Device.ClearQueue()
        Print("待ち行列から {Removed.Length} 人を外した")
```

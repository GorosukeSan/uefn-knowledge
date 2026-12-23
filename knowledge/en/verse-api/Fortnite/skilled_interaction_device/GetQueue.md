# skilled_interaction_device.GetQueue

> Summary: Gets the queue of `agent`(s) who are awaiting interaction.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gets the queue of `agent`(s) who are awaiting interaction.
GetQueue<public>():[]agent = external {}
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

getqueue_example := class(creative_device):
    @editable
    Device:skilled_interaction_device = skilled_interaction_device{}

    OnBegin<override>()<suspends>:void =
        Waiting := Device.GetQueue()
        Print("待ち行列: {Waiting.Length} 人")
```

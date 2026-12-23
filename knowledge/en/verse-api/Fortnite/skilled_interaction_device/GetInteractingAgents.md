# skilled_interaction_device.GetInteractingAgents

> Summary: Gets the `agent`(s) who are currently interacting
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gets the `agent`(s) who are currently interacting
GetInteractingAgents<public>():[]agent = external {}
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

getinteractingagents_example := class(creative_device):
    @editable
    Device:skilled_interaction_device = skilled_interaction_device{}

    OnBegin<override>()<suspends>:void =
        Active := Device.GetInteractingAgents()
        Print("インタラクション中: {Active.Length} 人")
```

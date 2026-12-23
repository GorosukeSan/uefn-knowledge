# chair_device.GetSeatedAgent

> Summary: Returns the `agent` currently occupying the chair.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the `agent` currently occupying the chair.
GetSeatedAgent<public>():?agent = external {}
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

# チェアに座っている `agent` を `?agent` で返す。
getseatedagent_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}

    OnBegin<override>()<suspends>:void =
        Maybe := Target.GetSeatedAgent()
        if (Found := Maybe?):
            Print("GetSeatedAgent: agent が取れた")
        else:
            Print("GetSeatedAgent: 該当なし")
```

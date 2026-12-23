# skilled_interaction_device.RemoveFromQueue

> Summary: Remove `agent`(s) from the queue, has the option to remove all entries that exist for that agent or not This does not end the interaction for any agents. Returns the number of agents that were removed.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Remove `agent`(s) from the queue, has the option to remove all entries that exist for that agent or not
# This does not end the interaction for any agents.
# Returns the number of agents that were removed.
RemoveFromQueue<public>(Agents:[]agent, AllEntries:logic):int = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- The interaction does not end.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

removefromqueue_example := class(creative_device):
    @editable
    Device:skilled_interaction_device = skilled_interaction_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人の待ち行列の全エントリを外す。インタラクション自体は終わらない。
        Removed := Device.RemoveFromQueue(array{Agent}, true)
        Print("{Removed} 件を待ち行列から外した")
```

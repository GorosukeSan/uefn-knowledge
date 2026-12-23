# skilled_interaction_device.EndInteraction

> Summary: Cancels the interaction, if in progress, for the provided `agent`. Does not clear the queue of any agent awaiting interaction
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Cancels the interaction, if in progress, for the provided `agent`.
# Does not clear the queue of any agent awaiting interaction
EndInteraction<public>(Agent:agent)<transacts><decides>:void = external {}

# Cancels the interaction, if in progress, for the provided `agent`(s).
# Does not clear the queue of any agent awaiting interaction
EndInteraction<public>(Agents:[]agent)<transacts><decides>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- The queue of pending interactions is not cleared.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

endinteraction_example := class(creative_device):
    @editable
    Device:skilled_interaction_device = skilled_interaction_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.EndInteraction[Agent]):
            Print("インタラクションを終えた")
```

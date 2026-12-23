# skilled_interaction_device.BeginInteraction

> Summary: Begins the interaction for the provided `agent`. Will cancel any other interactions already in progress for the `agent` if a queue is not being utilized. If a queue is being utilized and duplicate player entries are not allowed then any duplicate player entries in the queue will not be added. If the number of agents requesting interact fits into the current interaction configuration, then those agents will begin interact immediately and skip the queue entirely.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Begins the interaction for the provided `agent`.
# Will cancel any other interactions already in progress for the `agent` if a queue is not being utilized.
# If a queue is being utilized and duplicate player entries are not allowed then any duplicate player entries in the queue will not be added.
# If the number of agents requesting interact fits into the current interaction configuration, then those agents will begin
# interact immediately and skip the queue entirely.
BeginInteraction<public>(Agent:agent)<transacts><decides>:void = external {}

# Begins the interaction for the provided `agent`(s).
# Will cancel any other interactions already in progress for the `agent` if a queue is not being utilized.
# If a queue is being utilized and duplicate player entries are not allowed then any duplicate player entries in the queue will not be added.
# If the number of agents requesting interact fits into the current interaction configuration, then those agents will begin
# interact immediately and skip the queue entirely.
BeginInteraction<public>(Agents:[]agent)<transacts><decides>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- With a queue and duplicates not allowed, duplicate entries are not added to the queue. If the requested number of players fits the current settings, it starts immediately without going through the queue.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

begininteraction_example := class(creative_device):
    @editable
    Device:skilled_interaction_device = skilled_interaction_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.BeginInteraction[Agent]):
            Print("インタラクションを開始した")
```

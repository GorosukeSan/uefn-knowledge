# FortPlayerUtilities.IsSpectator

> Summary: Succeeds if `InAgent` is spectating the experience. Fails otherwise.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/FortPlayerUtilities`

## Declaration
```verse
# Succeeds if `InAgent` is spectating the experience. Fails otherwise.
(InAgent:agent).IsSpectator<native><public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.IsSpectator(...)` on a value of `agent`

## Behavior in the editor
- v44.00: `IsSpectator / GetSpectators / GetPlayersSpectating / GetSpectatedAgent on a player who is playing normally` → `isSpectator=f spectators=0 spectating=0 spectated=fail`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Checks whether the agent is a spectator.
isspectator_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Agent.IsSpectator[]):
            Print("Spectator")
        else:
            Print("Participant")
```

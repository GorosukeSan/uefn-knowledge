# FortPlayerUtilities.GetSpectatedAgent

> Summary: Returns the agent a spectator is currently spectating, fails if the spectator isn't spectating or isn't spectating an agent.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/FortPlayerUtilities`

## Declaration
```verse
# Returns the agent a spectator is currently spectating, fails if the spectator isn't spectating or isn't spectating an agent.
(InAgent:agent).GetSpectatedAgent<native><public>()<decides><reads>:agent
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.GetSpectatedAgent(...)` on a value of `agent`

## Behavior in the editor
- v44.00: `While alive with only 1 player: GetSpectatedAgent[], GetSpectators(), GetPlayersSpectating()` → `spectated=fail spectators=0 playersSpectating=0`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the agent the spectator is watching. Fails if they are not spectating.
getspectatedagent_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target := Agent.GetSpectatedAgent[]):
            Print("Got the spectated agent")
        else:
            Print("Not spectating")
```

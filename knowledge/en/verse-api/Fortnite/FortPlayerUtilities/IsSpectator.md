# FortPlayerUtilities.IsSpectator

> Summary: Succeeds if `InAgent` is spectating the experience. Fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/FortPlayerUtilities`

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
- Partially verified (v44.00, in the editor): `IsSpectator / GetSpectators / GetPlayersSpectating / GetSpectatedAgent on a player who is playing normally` → `isSpectator=f spectators=0 spectating=0 spectated=fail`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent が観戦者かどうかを調べる。
isspectator_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Agent.IsSpectator[]):
            Print("観戦者")
        else:
            Print("参加者")
```

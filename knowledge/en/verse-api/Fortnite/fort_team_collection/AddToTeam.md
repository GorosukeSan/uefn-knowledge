# fort_team_collection.AddToTeam

> Summary: Adds `InAgent` to `InTeam`. Fails if `InTeam` is not part of the `fort_team_collection`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Teams`

## Declaration
```verse
# Adds `InAgent` to `InTeam`.
# Fails if `InTeam` is not part of the `fort_team_collection`.
AddToTeam<public>(InAgent:agent, InTeam:team)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddToTeam to the current team / AddToTeam to another team → restore` → `sameTeam=ok other=moved back=ok`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボタンを押した agent を最初のチームへ移す。
addtoteam_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Teams := GetPlayspace().GetTeamCollection()
        if (FirstTeam := Teams.GetTeams()[0], Teams.AddToTeam[Agent, FirstTeam]):
            Print("チームに入れた")
        else:
            Print("チームに入れられなかった")
```

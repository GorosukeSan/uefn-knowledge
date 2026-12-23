# fort_team_collection.GetTeam

> Summary: Get the `team` that `InAgent` is on. Fails if `InAgent` is not on a team in this `fort_team_collection`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Teams`

## Declaration
```verse
# Get the `team` that `InAgent` is on.
# Fails if `InAgent` is not on a team in this `fort_team_collection`.
GetTeam<public>(InAgent:agent)<transacts><decides>:team
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTeam[] on the first player` → `teams=100 getTeam=team`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `InAgent`が所属する`team`を返す。
getteam_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Teams := GetPlayspace().GetTeamCollection()
        if (Result := Teams.GetTeam[Agent]):
            Print("GetTeam で値が取れた")
        else:
            Print("GetTeam が失敗した")
```

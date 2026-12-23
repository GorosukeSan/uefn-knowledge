# fort_team_collection.IsOnTeam

> Summary: Succeeds if `InAgent` is on `InTeam`. Fails if: * `InAgent` is not on `InTeam`. * `InTeam` is not part of the `fort_team_collection`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Teams`

## Declaration
```verse
# Succeeds if `InAgent` is on `InTeam`.
# Fails if:
# * `InAgent` is not on `InTeam`.
# * `InTeam` is not part of the `fort_team_collection`.
IsOnTeam<public>(InAgent:agent, InTeam:team)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Try IsOnTeam[] on every team (the index of the team it belongs to)` → `onTeams=-0 notOn=-123456789101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボタンを押した agent が最初のチームにいるかを調べる。
isonteam_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Teams := GetPlayspace().GetTeamCollection()
        if (FirstTeam := Teams.GetTeams()[0]):
            if (Teams.IsOnTeam[Agent, FirstTeam]):
                Print("最初のチームにいる")
            else:
                Print("最初のチームにはいない")
```

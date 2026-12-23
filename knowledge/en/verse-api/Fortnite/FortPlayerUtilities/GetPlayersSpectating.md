# FortPlayerUtilities.GetPlayersSpectating

> Summary: Returns an `[]player`s currently spectating `InPlayer`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/FortPlayerUtilities`

## Declaration
```verse
# Returns an `[]player`s currently spectating `InPlayer`.
(InPlayer:player).GetPlayersSpectating<native><public>()<transacts>:[]player
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetPlayersSpectating(...)` on a value of `player`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `While alive with only 1 player: GetSpectatedAgent[], GetSpectators(), GetPlayersSpectating()` → `spectated=fail spectators=0 playersSpectating=0`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# プレイヤーを観戦している人の一覧を返す。
getplayersspectating_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            Spectators := Player.GetPlayersSpectating()
            Print("観戦者: {Spectators.Length} 人")
```

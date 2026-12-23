# FortPlayerUtilities.SendToLobby

> Summary: Sends `InPlayer` back to the main game lobby.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/FortPlayerUtilities`

## Declaration
```verse
# Sends `InPlayer` back to the main game lobby.
(InPlayer:player).SendToLobby<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.SendToLobby(...)` on a value of `player`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }

# プレイヤーをロビーに戻す。
sendtolobby_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            Player.SendToLobby()
```

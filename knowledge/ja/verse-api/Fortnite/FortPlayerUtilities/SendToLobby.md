# FortPlayerUtilities.SendToLobby

> 要約: `InPlayer` をメインのゲームロビーに戻す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/FortPlayerUtilities`

## 宣言
```verse
# Sends `InPlayer` back to the main game lobby.
(InPlayer:player).SendToLobby<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `player` の値に対して `X.SendToLobby(...)` と呼ぶ

## 例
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

# hud_message_device.ClearAllMessages

> 要約: このHUDメッセージデバイスの対象となるすべてのプレイヤーについて、キューに溜まった*Messages*を消去する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Clears all queued *Messages* from all players that are affected by this HUD Message Device.
ClearAllMessages<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Show(プレイヤー) → ClearAllMessages` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このHUDメッセージデバイスの対象となるすべてのプレイヤーについて、キューに溜まった*Messages*を消去する。
clearallmessages_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ClearAllMessages()
```

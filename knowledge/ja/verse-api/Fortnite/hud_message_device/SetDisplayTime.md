# hud_message_device.SetDisplayTime

> 要約: HUDメッセージを表示する時間（秒）を設定する。`0.0`にすると表示し続ける。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the time (in seconds) the HUD message will be displayed. `0.0` will display the HUD message persistently.
SetDisplayTime<public>(Time:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、既定・代表値・負の値を読み返し）: `既定 / SetDisplayTime(4.0) / (-2.0) の後の GetDisplayTime` → `default=5.000000 set4=4.000000 setNeg=-1.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# HUDメッセージを表示する時間（秒）を設定する。`0.0`にすると表示し続ける。
setdisplaytime_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetDisplayTime(5.0)
```

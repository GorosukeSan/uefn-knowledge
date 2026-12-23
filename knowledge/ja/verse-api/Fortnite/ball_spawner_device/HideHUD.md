# ball_spawner_device.HideHUD

> 要約: デバイスで設定されている場合、浮遊するHUDアイコンをプレイヤーから隠す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Hides the floating HUD Icons from players, if these have been configured by the device.
HideHUD<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスで設定されている場合、浮遊するHUDアイコンをプレイヤーから隠す。
hidehud_example := class(creative_device):
    @editable
    Target:ball_spawner_device = ball_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.HideHUD()
```

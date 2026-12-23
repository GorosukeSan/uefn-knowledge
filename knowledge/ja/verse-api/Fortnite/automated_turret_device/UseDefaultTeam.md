# automated_turret_device.UseDefaultTeam

> 要約: タレットのチームを設定どおりに戻す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the turret to the Default Team.
# * Only usable if `Possible Targets` is not set to `Everyone`.
UseDefaultTeam<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `UseDefaultTeam → SetTeam(P) に戻す` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# タレットのチームを設定どおりに戻す。
usedefaultteam_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.UseDefaultTeam()
```

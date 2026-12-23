# automated_turret_device.SetTarget

> 要約: agent を標的にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the supplied `Agent` as the turret's target.
# * The target will only change if `Agent` is within the activation radius, has direct line-of-sight to the turret,
# is on a targetable team as determined by `Possible Targets`, and is not Down But Not Out.
SetTarget<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `TargetFoundEvent を購読して SetTarget(P) → GetTarget` → `target=none targetFoundEvents=0`（プレイヤーが装置から遠かった。そばへ移して取り直し）
<!-- CHK:BEGIN -->

## 注意点
- SetTarget(P) の直後も GetTarget は none のままで、TargetFoundEvent も出なかった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# agent を標的にする。
settarget_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetTarget(Agent)
```

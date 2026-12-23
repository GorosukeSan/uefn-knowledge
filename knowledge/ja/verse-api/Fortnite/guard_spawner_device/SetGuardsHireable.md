# guard_spawner_device.SetGuardsHireable

> 要約: ガードを雇えるようにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Allows guards to be hired.
SetGuardsHireable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetGuardsHireable → CanBeHired` → `canBeHired false->false`
<!-- CHK:BEGIN -->

## 注意点
- SetGuardsHireable の後も CanBeHired は false のままだったが、Hire(P) では HiredEvent が 1 回出た。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ガードを雇えるようにする。
setguardshireable_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetGuardsHireable()
```

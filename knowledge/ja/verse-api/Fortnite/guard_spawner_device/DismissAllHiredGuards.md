# guard_spawner_device.DismissAllHiredGuards

> 要約: 雇われているガードをすべて解雇する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Dismisses all hired guards.
DismissAllHiredGuards<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → Hire(P) → DismissedEvent を購読して DismissAllHiredGuards` → `dismissedEvents=1 agents=1`
<!-- CHK:BEGIN -->

## 注意点
- 解雇の後も GetAgents の数は 1 のままだった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 雇われているガードをすべて解雇する。
dismissallhiredguards_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DismissAllHiredGuards()
```

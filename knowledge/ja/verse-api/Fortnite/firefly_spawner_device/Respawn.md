# firefly_spawner_device.Respawn

> 要約: 新しいホタルをスポーンする。以前のホタルは新規スポーンの前に破棄される。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns new fireflies. The previous fireflies will be destroyed before a new fireflies spawn.
(/Fortnite.com/Devices/firefly_spawner_device:)Respawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/FortPlayerUtilities }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 新しいホタルをスポーンする。以前のホタルは新規スポーンの前に破棄される。
respawn_example := class(creative_device):
    @editable
    Target:firefly_spawner_device = firefly_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Respawn()
```

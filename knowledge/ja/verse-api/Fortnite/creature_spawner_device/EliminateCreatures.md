# creature_spawner_device.EliminateCreatures

> 要約: このデバイスがスポーンしたクリーチャーをすべて倒す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Eliminates all creatures spawned by this device.
EliminateCreatures<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスがスポーンしたクリーチャーをすべて倒す。
eliminatecreatures_example := class(creative_device):
    @editable
    Target:creature_spawner_device = creature_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.EliminateCreatures()
```

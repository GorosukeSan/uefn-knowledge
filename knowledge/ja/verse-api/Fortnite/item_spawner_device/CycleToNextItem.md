# item_spawner_device.CycleToNextItem

> 要約: 設定されている次のアイテムに切り替える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Cycles device to next configured item.
CycleToNextItem<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SpawnItem → CycleToNextItem → SpawnItem` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 設定されている次のアイテムに切り替える。
cycletonextitem_example := class(creative_device):
    @editable
    Target:item_spawner_device = item_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.CycleToNextItem()
```

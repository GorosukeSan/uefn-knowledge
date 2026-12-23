# objective_device.Destroy

> 要約: 目標アイテムを破壊する。アイテムの表示状態や体力に関係なく行われる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroys the objective item. This is done regardless of the visibility or health of the item.
Destroy<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DestroyedEvent を購読して Destroy(P) → GetHealth` → `destroyedEvents=1 health=0.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

destroy_example := class(creative_device):
    @editable
    Device:objective_device = objective_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人が目標を破壊したことにする。
        Device.Destroy(Agent)
```

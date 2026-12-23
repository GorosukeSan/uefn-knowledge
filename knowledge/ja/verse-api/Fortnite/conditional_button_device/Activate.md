# conditional_button_device.Activate

> 要約: ボタンを押したことにする（アイテムが足りないと NotEnoughItemsEvent）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Activates this device. `Agent` is used as the instigator of the action.
Activate<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ActivatedEvent / NotEnoughItemsEvent を購読して Activate(P)` → `activated=0 notEnough=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ボタンを押したことにする（アイテムが足りないと NotEnoughItemsEvent）。
activate_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Activate(Agent)
```

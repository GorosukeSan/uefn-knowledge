# fishing_zone_device.Restock

> 要約: 釣り上げて取り除かれたアイテムをすべて在庫に戻す。*Pool Type* が *Device Inventory* のときのみ動作する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns all caught and removed items to the inventory. This only works when *Pool Type* is set to *Device Inventory*.
Restock<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Restock → Reset → Disable → Enable` → `no error`

## 注意点
- *Pool Type* が *Device Inventory* のときのみ動作

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 釣り上げて取り除かれたアイテムをすべて在庫に戻す。
restock_example := class(creative_device):
    @editable
    Target:fishing_zone_device = fishing_zone_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Restock()
```

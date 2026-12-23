# item_granter_device.GrantItem

> 要約: `Agent`にアイテムを付与する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Grants an item to `Agent`.
GrantItem<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- 以下の実機の値は、アイテムを 1 つも登録していない granter（置いたまま）での結果。
- 呼んでもプレイヤーの持ち物の数は変わらない（16 → 16）、ItemGrantedEvent も 0 回（v44.00）。

## 実機での挙動
- v44.00: `ItemGrantedEvent / GrantItemWithCountEvent を購読して GrantItem(P)` → `granted=0 withCount=0 lastCount=-99 index=0`
- v44.00: `アイテムの入っていない granter で GrantItem / GrantItemIndex / GrantItemToAll → プレイヤーの持ち物の数（イベントの代わりの 2 方向目）` → `items before=16 afterGrant=16 afterIndexAndAll=16 grantedEvents=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent`にアイテムを付与する。
grantitem_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.GrantItem(Agent)
```

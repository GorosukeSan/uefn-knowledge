# item_granter_device.GrantItemIndex

> 要約: 指定した`ItemIndex`のアイテムを`Agent`に付与する。`Agent`を省略するオーバーロードもある。範囲外の場合に付与されるアイテムは*Cycle Behavior*で決まる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3100}
# Grants an item at a specific `ItemIndex` to an `Agent`.
# `Index` should be between `0` and the available item count - 1.
# If Value is out of bounds, which item is granted is determined by *Cycle Behavior*.
GrantItemIndex<public>(Agent:agent, ItemIndex:int):void = external {}

@available {MinUploadedAtFNVersion := 3100}
# Grants an item at a specific `ItemIndex` to all players.
# Only functions when *Receiving Players* is set to *All* or *Team Index*.
# `Index` should be between `0` and the available item count - 1.
# If Value is out of bounds, which item is granted is determined by *Cycle Behavior*.
GrantItemIndex<public>(ItemIndex:int):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 3100}`（v31.00 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- 以下の実機の値は、アイテムを 1 つも登録していない granter（置いたまま）での結果。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `イベントを購読して GrantItemIndex(P, 0) → GrantItemIndex(0)` → `granted=0 withCount=0 lastCount=-99 index=0`

## 注意点
- `Index`は0からアイテム数-1の範囲で指定する。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 指定した`ItemIndex`のアイテムを`Agent`に付与する。
grantitemindex_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.GrantItemIndex(Agent, 1)
```

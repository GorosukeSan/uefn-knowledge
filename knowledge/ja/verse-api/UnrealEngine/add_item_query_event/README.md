# add_item_query_event

> 要約: アイテム追加時に使う `scene_event`。まず `find_inventory_event` で最適なインベントリを探し、その後この問い合わせで追加の可否などを確認する。`Item`・`Inventory`・`Errors` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# When adding an item, 'find_inventory_event' is used as a first pass to find the best inventory for an item. It is sent downwards.
# 'add_item_query_event' can be used to veto inventory choices, sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
add_item_query_event<native><public> := class<epic_internal>(scene_event):
    Item<native><public>:item_component

    Inventory<native><public>:inventory_component

    var<private> Errors<native><public>:[]add_item_error = external {}

    AddError<public>(Error:add_item_error):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Item` | `Item<native><public>:item_component` |  |
| `Inventory` | `Inventory<native><public>:inventory_component` |  |
| `Errors` | `var<private> Errors<native><public>:[]add_item_error = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddError](AddError.md) |  |

## 挙動のまとめ
- item の entity に付けた component には、AddItem の問い合わせ（add_item_query_event）が 1 回も届かなかった（addQ=0）。digest の「item の entity から下へも送る」と合わない（片側だけ確認）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `item の entity に付けた component が受ける add_item_query_event（Inventory が追加先か）` → `spyOnItemEntity: find=0:- addQ=0(-) removeQ=0 equipQ=0 unequipQ=0`

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

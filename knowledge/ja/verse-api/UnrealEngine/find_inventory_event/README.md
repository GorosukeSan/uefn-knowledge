# find_inventory_event

> 要約: アイテム追加時に最初に使う `scene_event`で、最適なインベントリを探す。`ItemComponent`、選ばれたインベントリ、その優先度を持つ。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# When adding an item, 'find_inventory_event' is used as a first pass to find the best inventory for an item. It is sent downwards.
# 'add_item_query_event' can be used to veto inventory choices. It is sent upwards.
find_inventory_event<native><public> := class<epic_internal>(scene_event):
    ItemComponent<native><public>:item_component

    var ChosenInventory<native><public>:?inventory_component = external {}

    var ChosenInventoryPriority<native><public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ItemComponent` | `ItemComponent<native><public>:item_component` |  |
| `ChosenInventory` | `var ChosenInventory<native><public>:?inventory_component = external {}` |  |
| `ChosenInventoryPriority` | `var ChosenInventoryPriority<native><public>:float = external {}` |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddItemDistribute のとき、インベントリの entity に find_inventory_event が届くか（ChosenInventory の初期値）` → `distribute: find=1:set(prio=1.000000) addQ=3(mine) removeQ=0 equipQ=0 unequipQ=0`

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

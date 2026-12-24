# find_inventory_event

> 要約: `AddItemDistribute`で「どのインベントリに入れるか」を探すときに、上から下へ送られるイベントです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
カバンの中に「ポーション専用」「弾専用」のような小分けのインベントリを作り、合う物を自動で選ばせたいときに使います。小分けの側で受け取り、自分が合うと思ったら`ChosenInventory`を自分に書き換えます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

potion_category := class(item_category){}

# ポーション専用のインベントリの entity に付ける
potion_pocket_component := class<final_super>(component):

    Priority:float = 10.0

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Search := find_inventory_event[SceneEvent]
            Search.ChosenInventoryPriority < Priority
            IsPotion[Search.ItemComponent]
            Pocket := Entity.GetComponent[inventory_component]
        then:
            set Search.ChosenInventory = option{Pocket}
            set Search.ChosenInventoryPriority = Priority
        false

    IsPotion(Item:item_component)<decides><reads>:void =
        Potions := for (Category : Item.Categories, potion_category[Category]):
            Category
        Potions.Length > 0
```

入れてはいけない物を断るのは、このイベントではなく[add_item_query_event](../add_item_query_event/README.md)の役目です。

## 動きと注意点
受け取った時点で、`ChosenInventory`には既に候補が入っていて、優先度は1.0でした（v44.00）。空だと思わずに、優先度を比べて勝つときだけ書き換えます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ItemComponent` | `item_component` | 入れ先を探しているアイテム。 |
| `ChosenInventory` | `?inventory_component` | 今の候補。書き換えられます。 |
| `ChosenInventoryPriority` | `float` | 今の候補の優先度。大きい方を選ぶように、自分で比べて書きます。 |

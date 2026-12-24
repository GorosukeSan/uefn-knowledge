# unequip_item_query_event

> 要約: 構えたアイテムをしまう直前に「しまってよいか」を尋ねてくるイベントです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
溜めている間は持ち替えさせない、旗を持っている間は武器を出せない、といった作りに使います。断ると装備したままになりました（v44.00）。

受け取り方は[equip_item_query_event](../equip_item_query_event/README.md)と同じで、キャストする型と、`AddError`に渡す理由の親（`unequip_item_error`）だけが変わります。断り続けると、プレイヤーはほかの武器へ持ち替えられなくなります。終わりの条件を必ず決めておきましょう。

## 宣言
```verse
# When unequipping an item, 'unequip_item_query_event' can be used to veto the unequip. It is sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
unequip_item_query_event<native><public> := class(scene_event):
    Item<native><public>:item_component

    var<private> Errors<native><public>:[]unequip_item_error = external {}

    AddError<public>(Error:unequip_item_error):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Item` | `item_component` | しまおうとしているアイテム。 |
| `Errors` | `[]unequip_item_error` | これまでに断った理由の一覧。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddError` | 理由を渡して断ります。 |

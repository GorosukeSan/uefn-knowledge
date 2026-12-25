# add_item_result

> 要約: アイテムが入った結果です。新しく増えた物と、既にある物へ足された分が分かれています。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
`AddItem`が成功したときの値や、`AddItemEvent`で受け取ります。弾や素材のようにまとめられる物は、渡したentityがそのまま入るとは限りません。既にあるスタックに足されると、`AddedItems`ではなく`ModifiedItems`に出ます。

```verse
OnAdded(Result:add_item_result):void =
    for (Item : Result.AddedItems):
        Print("新しい枠に入った")
    for:
        Changed : Result.ModifiedItems
        Stack := Changed(0).GetComponent[stackable_component]
    do:
        # Changed(1) は足される前の数
        Print("{Stack.StackSize - Changed(1)}個増えた")
```

## 宣言
```verse
add_item_result<native><public> := class<epic_internal>:
    # Items that were newly added to this inventory as a result of the transaction.
    AddedItems<native><public>:[]entity

    # Items whose stack size changed as a result of the transaction, and the previous stack size value.
    ModifiedItems<native><public>:[]tuple(entity, int)
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AddedItems` | `[]entity` | 新しく入ったアイテムのentity。 |
| `ModifiedItems` | `[]tuple(entity, int)` | 数が変わったアイテムと、変わる前の数のタプル。 |

## 関連
- [inventory_component](../inventory_component/README.md)

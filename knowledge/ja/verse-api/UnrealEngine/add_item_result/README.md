# add_item_result

> 要約: アイテム追加の結果を表すクラス。追加されたアイテム（`AddedItems`）と変更されたアイテム（`ModifiedItems`）を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
add_item_result<native><public> := class<epic_internal>:
    # Items that were newly added to this inventory as a result of the transaction.
    AddedItems<native><public>:[]entity

    # Items whose stack size changed as a result of the transaction, and the previous stack size value.
    ModifiedItems<native><public>:[]tuple(entity, int)
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AddedItems` | `AddedItems<native><public>:[]entity` | Items that were newly added to this inventory as a result of the transaction. |
| `ModifiedItems` | `ModifiedItems<native><public>:[]tuple(entity, int)` | Items whose stack size changed as a result of the transaction, and the previous stack size value. |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

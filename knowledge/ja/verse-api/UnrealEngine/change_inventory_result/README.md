# change_inventory_result

> 要約: インベントリ変更の結果を表すクラス。`ItemComponent`、変更前 `PreviousInventory`、変更後 `CurrentInventory` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
change_inventory_result<native><public> := class<epic_internal>:
    ItemComponent<native><public>:item_component

    PreviousInventory<native><public>:?inventory_component

    CurrentInventory<native><public>:?inventory_component
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ItemComponent` | `ItemComponent<native><public>:item_component` |  |
| `PreviousInventory` | `PreviousInventory<native><public>:?inventory_component` |  |
| `CurrentInventory` | `CurrentInventory<native><public>:?inventory_component` |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

# change_equipped_result

> 要約: 装備変更の結果を表すクラス。対象の `ItemComponent` と装備されたかどうか `IsItemEquipped` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
change_equipped_result<native><public> := class<epic_internal>:
    ItemComponent<native><public>:item_component

    IsItemEquipped<native><public>:logic
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ItemComponent` | `ItemComponent<native><public>:item_component` |  |
| `IsItemEquipped` | `IsItemEquipped<native><public>:logic` |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

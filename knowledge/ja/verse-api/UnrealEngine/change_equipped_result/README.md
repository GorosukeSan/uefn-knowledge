# change_equipped_result

> 要約: 構えたのか、しまったのかを伝える結果です。`item_component`の`ChangeEquippedEvent`で届きます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
手に持っている間だけ光る、足が速くなる、といったアイテムに使います。1つのイベントで両方の向きが届くので、`IsItemEquipped`で分けます。

```verse
OnChanged(Result:change_equipped_result):void =
    if (Result.IsItemEquipped?):
        StartEffect()
    else:
        StopEffect()
```

## 宣言
```verse
change_equipped_result<native><public> := class<epic_internal>:
    ItemComponent<native><public>:item_component

    IsItemEquipped<native><public>:logic
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ItemComponent` | `item_component` | 状態が変わったアイテム。 |
| `IsItemEquipped` | `logic` | 構えたなら`true`、しまったなら`false`。 |

## 関連
- [item_component](../item_component/README.md)

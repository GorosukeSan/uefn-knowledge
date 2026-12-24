# change_inventory_result

> 要約: アイテムがどのインベントリからどのインベントリへ移ったかを伝える結果です。`item_component`の`ChangeInventoryEvent`で届きます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
拾われた、捨てられた、をアイテムの側で知るときに使います。`CurrentInventory`が`false`なら、今は誰の持ち物でもありません。

```verse
OnMoved(Result:change_inventory_result):void =
    if (Result.CurrentInventory?):
        Print("拾われた")
    else:
        Print("持ち物から出た")
```

別のインベントリへ移したときは、1回ではなく2回届きました。「元からなしへ」と「なしから先へ」です（v44.10）。`PreviousInventory`と`CurrentInventory`が両方入っている前提で書くと、移動を見落とします。

## 宣言
```verse
change_inventory_result<native><public> := class<epic_internal>:
    ItemComponent<native><public>:item_component

    PreviousInventory<native><public>:?inventory_component

    CurrentInventory<native><public>:?inventory_component
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ItemComponent` | `item_component` | 移ったアイテム。 |
| `PreviousInventory` | `?inventory_component` | 前のインベントリ。無ければ`false`。 |
| `CurrentInventory` | `?inventory_component` | 今のインベントリ。持ち物の外なら`false`。 |

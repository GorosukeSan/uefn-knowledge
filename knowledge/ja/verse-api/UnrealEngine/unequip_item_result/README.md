# unequip_item_result

> 要約: どのアイテムの装備が外れたかを伝える結果です。インベントリの`UnequipItemEvent`で届きます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
[equip_item_result](../equip_item_result/README.md)と組にして、構えている間だけの表示や効果を片付けるのに使います。インベントリから出たときも装備は外れるので、手放したかどうかまで知りたい場合は`RemoveItemEvent`も一緒に待ちます。

このイベントは、外側のインベントリにも順に届きます。小分けのインベントリがあるときは、いちばん外側で1回だけサブスクライブすれば足ります。

## 宣言
```verse
unequip_item_result<native><public> := class<epic_internal>:
    Item<native><public>:entity
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Item` | `entity` | 装備が外れたアイテムのentity。 |

## 関連
- [inventory_component](../inventory_component/README.md)

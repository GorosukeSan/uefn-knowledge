# equip_item_result

> 要約: どのアイテムを構えたかを伝える結果です。インベントリの`EquipItemEvent`で届きます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
持ち主が何に持ち替えても、1か所で知りたいときに使います。プレイヤーの武器ホットバーで待てば、どの武器を構えたかで画面の説明を切り替えられます。

```verse
OnEquipped(Result:equip_item_result):void =
    if (Rank := Result.Item.GetComponent[rarity_component]):
        ShowRarity(Rank.Rarity)
```

特定のアイテム1つだけを見張るなら、アイテム側の`ChangeEquippedEvent`（[change_equipped_result](../change_equipped_result/README.md)）の方が簡単です。`Equip`の戻り値はこの型ではなく、成功か失敗かだけが分かります。

## 宣言
```verse
equip_item_result<native><public> := class<epic_internal>:
    Item<native><public>:entity
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Item` | `entity` | 構えたアイテムのentity。 |

## 関連
- [inventory_component](../inventory_component/README.md)

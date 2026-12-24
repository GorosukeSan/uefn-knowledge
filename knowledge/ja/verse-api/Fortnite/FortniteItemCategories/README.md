# FortniteItemCategories（モジュール直下の値）

> 要約: アイテムの種類を表す値です。`item_component`の`Categories`に入れて使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization/FortniteItemCategories`

## 使いどころ
自作アイテムに、Fortniteのアイテムと同じ分類を付けたいときに使います。

| 値 | 種類 |
| --- | --- |
| `WorldItem` | 武器ホットバーに入れるアイテム |
| `Currency` | 通貨 |
| `Trap` | トラップ |
| `Ammo` | 弾薬 |
| `Resource` | 資源 |
| `WeaponMelee` | 近接武器 |
| `WeaponRanged` | 遠距離武器 |

`WorldItem`の無いアイテムが武器ホットバーへ入るのは、ほかのインベントリに空きが無いときだけです。手に持たせたい道具なら`WorldItem`を付けます。

## 使い方
銃を持っているときだけ通れる扉のように、種類を調べる使い方もできます。

```verse
IsRanged(Item:item_component)<decides><reads>:void =
    Item.Categories.Find[FortniteItemCategories.WeaponRanged]
```

自分の分類を足したいときは[item_category](../../UnrealEngine/item_category/README.md)を継承します。

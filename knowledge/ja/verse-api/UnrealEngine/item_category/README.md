# item_category

> 要約: アイテムの分類を表す型です。継承して、自分のゲーム用の分類を増やせます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
「ポーション」「素材」「クエスト用」のような分け方を作り、`item_component`の`Categories`に入れます。Fortniteに元からある分類は、[FortniteItemCategories](../../Fortnite/FortniteItemCategories/README.md)にそろっています。

```verse
potion_category := class(item_category){}

IsPotion(Item:item_component)<decides><reads>:void =
    Found := for (Category : Item.Categories, potion_category[Category]):
        Category
    Found.Length > 0
```

## 動きと注意点
調べるときは`=`ではなく、例のようにキャストします。`<unique>`の型なので、`potion_category{}`を2回作ると別の物になり、`=`では一致しませんでした（v44.00）。

`Categories`に値を入れるときは、作った物を1つの定数に持っておくと、`Find`でも比べられます。

## 宣言
```verse
# item_category is used to classify items.
item_category<native><public> := class<castable><concrete><unique><allocates>:
```

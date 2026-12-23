# item_category

> 要約: アイテムを分類するために使う `item_category`。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# item_category is used to classify items.
item_category<native><public> := class<castable><concrete><unique><allocates>:
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `item_category の派生を 2 つ作って =（<unique>）とキャスト` → `sameClassEqual=f selfEqual=t castB=f castBase=t`

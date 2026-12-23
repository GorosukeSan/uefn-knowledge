# classifiable_subset.FilterByType

> 要約: 指定した型（と派生）の要素だけの集合を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@experimental
# Returns a new set that contains all the elements in `InSet` that are of type `element_type`.
(InSet:classifiable_subset(t) where t:castable_subtype(k), k:type).FilterByType<native><public>(element_type:castable_subtype(k))<transacts>:classifiable_subset(t)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない
- 拡張関数: `classifiable_subset` の値に対して `X.FilterByType(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a, b の集合を FilterByType(b)` → `a=fail b=ok`

## 例
```verse
using { /Verse.org/Simulation }

item := class<castable>{}
sword := class(item){}

OnlySwords(Set:classifiable_subset(item))<transacts>:classifiable_subset(item) =
    Set.FilterByType(sword)
```

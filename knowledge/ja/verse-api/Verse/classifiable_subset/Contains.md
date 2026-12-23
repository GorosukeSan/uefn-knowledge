# classifiable_subset.Contains

> 要約: その型（または子クラス）の要素が入っていれば成功する（@experimental）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@experimental
# Succeeds if `element_type` is present in `InSet`.
(InSet:classifiable_subset(t) where t:castable_subtype(k), k:type).Contains<public>(element_type:castable_subtype(k))<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない
- 拡張関数: `classifiable_subset` の値に対して `X.Contains(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `{a, child} の classifiable_subset で Contains[a / c / parent / child / tag]` → `a=t c=f parent=t child=t tag=t`

## 例
```verse
using { /Verse.org/Simulation }

item := class<castable>{}
sword := class(item){}

HasSword(Set:classifiable_subset(item))<reads><decides>:void =
    Set.Contains[sword]
```

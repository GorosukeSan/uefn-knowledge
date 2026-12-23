# classifiable_subset.ContainsAny

> 要約: 配列の型のどれかが入っていれば成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@experimental
# Succeeds if any of the `element_types` are present in `InSet`.
(InSet:classifiable_subset(t) where t:castable_subtype(k), k:type).ContainsAny<public>(element_types:[]castable_subtype(k))<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない
- 拡張関数: `classifiable_subset` の値に対して `X.ContainsAny(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a だけの集合で ContainsAny[a,b] / [b] / []` → `ab=ok b=fail empty=fail`

## 例
```verse
using { /Verse.org/Simulation }

item := class<castable>{}
sword := class(item){}
shield := class(item){}

HasEither(Set:classifiable_subset(item))<reads><decides>:void =
    Set.ContainsAny[array{sword, shield}]
```

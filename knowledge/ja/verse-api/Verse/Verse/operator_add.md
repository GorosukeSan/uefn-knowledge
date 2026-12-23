# Verse.operator'+'

> 要約: （classifiable_subset 同士の +）2 つの集合を合わせる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@experimental
# Returns a new set that is the union of all elements in `InSetL` set and `InSetR`.
operator'+'<native><public>((InSetL:classifiable_subset(t), InSetR:classifiable_subset(t)) where t:type)<transacts>:classifiable_subset(t)

# Concatenates two diagnostic messages.
operator'+'<public>(Lhs:diagnostic, Rhs:diagnostic)<computes>:diagnostic = external {}

# Concatenates a diagnostic message with a normal string, yielding a diagnostic message.
operator'+'<public>(Lhs:diagnostic, Rhs:string)<computes>:diagnostic = external {}

# Concatenates a normal string with a diagnostic message, yielding a diagnostic message.
operator'+'<public>(Lhs:string, Rhs:diagnostic)<computes>:diagnostic = external {}
```

- オーバーロード: 4 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@experimental`: 実験的機能。公開する島では使えない
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `{a} + {b} の Contains` → `a=ok b=ok`

## 仕様
### 数値の `+`（digest には載らない組み込み）
- float の `+` は IEEE-754 のまま。あふれると Inf（実行時エラーにはならない）、`Inf + (-Inf)` は NaN。

## 注意点
- 数値の `+` について書いた部分は数値の組み込み演算子の話で、上の digest の宣言（classifiable_subset・diagnostic）とは別物。

## 例
```verse
using { /Verse.org/Simulation }

UnionSize()<transacts>:void =
    A := MakeClassifiableSubset(array{1, 2})
    B := MakeClassifiableSubset(array{2, 3})
    # 2 つの集合を合わせる
    Merged := A + B
```

# float.IsFinite

> 要約: 有限の値ならその値を返して成功、NaN・無限大なら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns `X` if `X` is finite.
# Fails if `X` is one of:`
# * `+Inf`
# * `-Inf`
# * `NaN`
(X:float).IsFinite<public>()<computes><decides><predicts>:float = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `float` の値に対して `X.IsFinite(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(1.5).IsFinite[] / NaN / 無限大` → `1.500000 nan=fail inf=fail`

## 仕様
```verse
(X:float).IsFinite<public>()<computes><predicts><decides>:float=
    return (X > -Inf) and (X < Inf)
```
- NaN は比較がどちらも偽になるので失敗。成功したときは X をそのまま返す（`if (F := X.IsFinite[])` で有限と確かめた値を受け取れる）。

## 注意点
- Ceil / Floor / Round / Int の失敗条件（`not IsFinite`）と同じ判定。ただし有限でも 2^63 以上は Int などで実行時エラーになる（→ [Int](../Verse/Int.md)）。

## 例
```verse
Finite(X:float)<computes><decides>:float = X.IsFinite[]
```

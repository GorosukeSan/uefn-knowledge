# Verse.ArcSin

> 要約: Returns the inverse sine (arcsine) of `X` as a value in radians if `-1.0 <= X <= 1.0`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse sine (arcsine) of `X` as a value in radians if `-1.0 <= X <= 1.0`.
ArcSin<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ArcSin(1), ArcSin(2)` → `1.570796 out=1.570796`

## 仕様
- NaN は 2 つの比較がどちらも偽になるので 1.0 として扱われ、`ArcSin(NaN) = π/2（1.570796）` になる。

## 注意点
- 範囲外の入力で NaN は返らない（UEFN 実機 でも `ArcSin(2) = 1.570796`）。
- NaN が π/2 に化けて、エラーに気づけない。入力が NaN になりうるときは先に `IsFinite` で確かめる。
- 切り詰めに頼らず、自分で `Clamp(X, -1.0, 1.0)` してから渡すと、将来 NaN を返すように変わっても同じ結果になる。

## 例
```verse
SafeAsin(X:float)<reads>:float = ArcSin(Clamp(X, -1.0, 1.0))
```

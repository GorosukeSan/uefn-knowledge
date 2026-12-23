# Verse.Cos

> 要約: 余弦（ラジアン）。値は -1〜1。±Inf と NaN は NaN を返す（失敗しない）。偶関数。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the cosine of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`.
# Returns `NaN` if `not IsFinite[X]`.
Cos<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Cos(0), Cos(π)` → `1.000000 -1.000000`

## 仕様
- 角度はラジアン。度からは `Deg * PiFloat / 180.0`。`PiFloat` は `/Verse.org/Verse` の定数（3.141592653589793…）。

## 例
```verse
# 単位円上の点
CirclePoint(Radians:float)<reads>:tuple(float, float) = (Cos(Radians), Sin(Radians))
```

# Verse.Tan

> 要約: 正接（ラジアン）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the tangent of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`.
# Returns `NaN` if `not IsFinite[X]`.
Tan<native><public>(X:float)<reads>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Tan(π/4)` → `1.000000`

## 仕様
- 角度はラジアン。度からは `Deg * PiFloat / 180.0`。`PiFloat` は `/Verse.org/Verse` の定数（3.141592653589793…）。

## 注意点
- π/2 は float で正確に表せないので、`Tan(PiFloat / 2.0)` は Inf ではなく約 1.6e16 になる。

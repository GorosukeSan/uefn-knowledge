# Verse.ArTanh

> 要約: 逆双曲線正接。`ArTanh(1.0) = Inf`、`ArTanh(-1.0) = -Inf`、|X| > 1 と Inf は NaN（失敗しない）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse hyperbolic tangent of `X` if `IsFinite(X)`.
ArTanh<native><public>(X:float)<reads>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ArTanh(0.5), ArTanh(1)` → `0.549306 one=Inf`

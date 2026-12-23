# Verse.ArSinh

> 要約: 逆双曲線正弦。全実数が定義域で、NaN 以外では NaN にならない（ArSinh(Inf) = Inf、ArSinh(-Inf) = -Inf）。奇関数。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse hyperbolic sine of `X` if `IsFinite(X)`.
ArSinh<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ArSinh(1)` → `0.881374`

## 例
```verse
# 符号を保ったまま大きな値を圧縮する
Compress(X:float)<reads>:float = ArSinh(X)
```

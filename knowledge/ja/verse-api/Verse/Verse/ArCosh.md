# Verse.ArCosh

> 要約: 逆双曲線余弦（1 未満は NaN）。ArCosh(1.0) = 0、ArCosh(Inf) = Inf。失敗しない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse hyperbolic cosine of `X` if `1.0 <= X`.
ArCosh<native><public>(X:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ArCosh(2), ArCosh(0.5)` → `1.316958 under=NaN`

## 例
```verse
SafeArCosh(X:float)<reads>:float = ArCosh(Max(X, 1.0))
```

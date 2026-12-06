# Verse.Sgn

> 要約: 符号を返す。int 版は -1 / 0 / 1、float 版は -1.0 / 0.0 / 1.0、NaN なら NaN。`Sgn(-0.0) = 0.0`、`Sgn(Inf) = 1.0`。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the sign of `Val`:
# * `1` if `Val > 0`
# * `0` if `Val = 0`
# * `-1` if `Val < 0`
Sgn<public>(Val:int)<computes>:int = external {}

# Returns the sign of `Val`:
# * `1.0` if `Val > 0.0`
# * `0.0` if `Val = 0.0`
# * `-1.0` if `Val < 0.0`
# * `NaN` if `Val = NaN`
Sgn<public>(Val:float)<computes>:float = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Sgn(-5), Sgn(0), Sgn(2.5), Sgn(-0.0)` → `-1 0 1.000000 0.000000`

## 仕様
- どちらも `<computes>`。

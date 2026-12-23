# Verse.Lerp

> 要約: From から To へ Parameter で線形補間する。Parameter が 0〜1 の外でも外挿する（`Lerp(0, 10, 2) = 20`、`Lerp(0, 10, -0.5) = -5`）。式は `From*(1 - Parameter) + To*Parameter` で、Parameter が 0 / 1 のとき From / To がちょうど返る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
Lerp<native><public>(From:float, To:float, Parameter:float)<reads><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Lerp(0,10,0.25), Lerp(0,10,1.5)` → `2.500000 out=15.000000`

## 仕様
- `From + (To - From) * Parameter` の形と違い、`To - From` を作らないので、`Lerp(1.0e308, -1.0e308, 0.5)` でもあふれずに 0 になる。
- 宣言のコメント「すべての引数が有限であることを期待している」。Inf を入れると `Inf * 0` で NaN になる（`Lerp(0.0, Inf, 0.0) = NaN`）。

## 注意点
- 範囲の中に収めたいときは `Lerp(A, B, Clamp(T, 0.0, 1.0))`。
- 逆の計算（値から Parameter を求める InverseLerp）は `/Verse.org/Verse` には v43.12 時点では無い。`(V - A) / (B - A)` を自分で書く。

## 例
```verse
Smooth(From:float, To:float, T:float)<reads>:float = Lerp(From, To, Clamp(T, 0.0, 1.0))
```

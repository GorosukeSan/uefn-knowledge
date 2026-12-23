# Verse.ArcTan

> 要約: 逆正接（ラジアン）。1 引数版は -π/2〜π/2、2 引数版 `ArcTan(Y, X)` は点 (X, Y) の角度を -π より大きく π 以下で返す（**Y が先**）。`ArcTan(0.0, 0.0) = 0.0`。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse tangent (arctangent) of `X` as a value in radians such that:`-PiFloat/2.0 <= ArcTan(x) <= PiFloat/2.0`.
ArcTan<native><public>(X:float)<reads><predicts>:float

@vm_no_effect_token
@rtfm_always_open
# Returns the angle in radians at the origin between a ray pointing to `(X, Y)` and the positive `X` axis such that `-PiFloat < ArcTan(Y, X) <= PiFloat`.
# Returns `0.0` if `X=0.0 and Y=0.0`.
ArcTan<native><public>(Y:float, X:float)<reads><predicts>:float
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ArcTan(1), ArcTan(1, -1)` → `0.785398 two=2.356194`

## 仕様
- `FMath::Atan2` は `X == 0 && Y == 0` なら 0 を返し、それ以外は C の `atan2`。
- `Extensionalize` で -0.0 を +0.0 にそろえるので、`ArcTan(-0.0, -1.0)` は C の `atan2` の -π ではなく **π** になる。範囲は宣言のコメントどおり `-π < 結果 <= π`。

## 注意点
- 引数の順は `ArcTan(Y, X)`（C の `atan2` と同じ）。`ArcTan(X, Y)` と書くと角度が 90° ずれる。
- /Verse.org の座標は左手系（Forward / Left / Up）。平面上の向きを出すときは、どの 2 軸を X・Y として渡すかで回る向きが変わる。

## 例
```verse
Angle(Y:float, X:float)<reads>:float = ArcTan(Y, X) * 180.0 / PiFloat   # 度
```

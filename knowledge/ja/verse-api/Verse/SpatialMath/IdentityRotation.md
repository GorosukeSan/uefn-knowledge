# SpatialMath.IdentityRotation

> 要約: Makes the identity `rotation`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Makes the identity `rotation`.
IdentityRotation<native><public>()<converges><predicts>:rotation
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 仕様
- `GetAxis()` は -Forward、`GetAngleDegrees()` は 0、`GetYawPitchRollDegrees()` は (0, 0, 0)。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IdentityRotation() の文字列と YPR` → `{Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000} ypr=(0.000000,0.000000,0.000000)`
- 確認済み（v44.00 実機、式 D - 2(D・N)N などの手計算との一致）: `ReflectVector を D - 2(D・N)N と比べる。単位回転の角度とベクトル、-V と 0 - V` → `reflect=1 identity vector=1 angle=1 neg=1`

## 注意点
- 恒等回転の軸は -Forward（digest の `GetAxis` の説明の +Forward とは逆）。
- 「恒等かどうか」を `=` で判定すると、360 度回した回転などで false になる。`AngularDistanceDegrees(IdentityRotation(), R)` が小さいかで見る。

## 例
```verse
using { /Verse.org/SpatialMath }

# 効果指定子なしでも呼べる
Ident():rotation = IdentityRotation()
```

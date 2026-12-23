# SpatialMath.ReflectVector

> 要約: Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`.
ReflectVector<public>(Direction:vector3, SurfaceNormal:vector3)<reads><predicts>:vector3 = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 法線は中で正規化するので、長さ 2 の法線でも同じ結果。法線の向き（`+Up` / `-Up`）を逆にしても同じ結果。
- 法線が 0 ベクトルだと `L = 0` で割って 3 成分とも NaN。`<decides>` ではないので失敗しない。
- digest の説明は「`SurfaceNormal` の成分を反転する」で、`Direction` の法線方向の成分だけ符号を変える、という意味。
- 効果は `<reads>`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(Up -1, Fwd 1) を Up 法線で反射` → `{Forward = 1.000000, Left = 0.000000, Up = 1.000000}`
- 確認済み（v44.00 実機、式 D - 2(D・N)N などの手計算との一致）: `ReflectVector を D - 2(D・N)N と比べる。単位回転の角度とベクトル、-V と 0 - V` → `reflect=1 identity vector=1 angle=1 neg=1`

## 注意点
- `/UnrealEngine.com` 版 [ReflectVector](../../UnrealEngine/SpatialMath/ReflectVector.md) は `<decides>` で、法線を正規化できない（ほぼ 0 か非有限）と失敗する。`/Verse.org` 版は失敗せず NaN を返すので、法線が 0 になりうるなら先に [IsAlmostZero](../vector3/IsAlmostZero.md) で確かめる。

## 例
```verse
using { /Verse.org/SpatialMath }

# 床（法線 Up）で跳ね返す。法線の長さは 1 でなくてよいが、0 ベクトルは NaN になる
Bounce(Velocity:vector3)<reads>:vector3 =
    ReflectVector(Velocity, vector3{Up := 1.0})
```

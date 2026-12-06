# rotation.GetAxis

> 要約: （旧来の rotation）回転軸（単位ベクトル）を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Makes a `vector3` from the axis of `rotation`.
# If `rotation` is nearly identity, this will return the +X axis. See also `GetAngle`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)GetAxis<native><public>()<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `rotation` の値に対して `X.GetAxis(...)` と呼ぶ

## 仕様
- 回転の向きの符号は軸に入る: Z 軸まわり -60 度は、軸 (0, 0, -1)・角度 60 度として返る。
- 軸と角度の約束は `MakeRotation`（+Z まわりの正の角度で +X → +Y）と同じ。
- `<reads>`。
- 片側だけ確認: 実機記録（Z60 → (0,0,1)、Z-60 → (0,0,-1)、単位回転 → (1,0,0)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Z 軸 60 度 / Z 軸 -60 度 / 単位回転の GetAxis` → `z60=(X=0.000000,Y=0.000000,Z=1.000000) z-60=(X=0.000000,Y=0.000000,Z=-1.000000) identity=(X=1.000000,Y=0.000000,Z=0.000000)`

## 注意点
- 単位回転かどうかの判定には使えない（ほぼ単位回転でも +X が返るだけ）。角度は `GetAngle` で見る。
- 四元数の符号（q と -q は同じ回転）によっては、同じ回転でも軸が反対向き・角度が 2π - θ で返ることがある（`GetAngle` を参照）。
- `/Verse.org/SpatialMath` 版: [../../Verse/rotation/GetAxis.md](../../Verse/rotation/GetAxis.md)（digest の説明では right-handed の角度に対する軸、ほぼ単位回転では +Forward）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExAxis(R:rotation)<reads>:vector3 =
    R.GetAxis()
```

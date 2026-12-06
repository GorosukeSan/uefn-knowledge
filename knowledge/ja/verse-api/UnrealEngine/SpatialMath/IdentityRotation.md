# SpatialMath.IdentityRotation

> 要約: （旧来の型）回転なしの rotation を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes the identity `rotation`.
(/UnrealEngine.com/Temporary/SpatialMath:)IdentityRotation<native><public>()<converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 仕様
- 片側だけ確認（v43.12 実機）: YawPitchRoll = (0,0,0)、角度 0、X を回すと X のまま。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IdentityRotation の YawPitchRoll・角度・X を回した結果` → `ypr=(0.000000,0.000000,0.000000) angle=0.000000 rotateX=(X=1.000000,Y=0.000000,Z=0.000000)`

## 注意点
- `/Verse.org/SpatialMath` の [IdentityRotation](../../Verse/SpatialMath/IdentityRotation.md) と同じ四元数（FromRotation で変換しても同じ）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
MoveOnly(Pos:vector3)<computes>:transform =
    transform{Translation := Pos, Rotation := IdentityRotation(), Scale := vector3{X := 1.0, Y := 1.0, Z := 1.0}}
```

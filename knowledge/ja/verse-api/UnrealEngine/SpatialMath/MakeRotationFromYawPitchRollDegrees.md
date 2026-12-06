# SpatialMath.MakeRotationFromYawPitchRollDegrees

> 要約: （旧来の型）ヨー（右）・ピッチ（上）・ロール（時計回り）の度から回転を作る。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Makes a `rotation` by applying `YawRightDegrees`, `PitchUpDegrees`, and `RollClockwiseDegrees`, in that order:
# * first a *yaw* about the Z axis with a positive angle indicating a clockwise rotation when viewed from above,
# * then a *pitch* about the new Y axis with a positive angle indicating 'nose up',
# * followed by a *roll* about the new X axis axis with a positive angle indicating a clockwise rotation when viewed along +X.
# Note that these conventions differ from `MakeRotation` but match `ApplyYaw`, `ApplyPitch`, and `ApplyRoll`.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeRotationFromYawPitchRollDegrees<native><public>(YawRightDegrees:float, PitchUpDegrees:float, RollClockwiseDegrees:float)<reads><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算

## 仕様
- 向き（digest の説明）: Yaw は Z 軸まわり、上から見て時計回り（右へ）が正。Pitch は新しい Y 軸まわり、機首上げが正。Roll は新しい X 軸まわり、+X 方向に見て時計回りが正。適用順は Yaw → Pitch → Roll。
- 片側だけ確認（v43.12 実機）: Yaw 90 で X → (0,1,0)、角度 90、軸 (0,0,1)。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw 90 で X を回す・角度・軸` → `rotateX=(X=0.000000,Y=1.000000,Z=0.000000) angle=90.000000 axis=(X=0.000000,Y=0.000000,Z=1.000000)`

## 注意点
- `/Verse.org/SpatialMath` にも同名の [MakeRotationFromYawPitchRollDegrees](../../Verse/SpatialMath/MakeRotationFromYawPitchRollDegrees.md) がある。FromRotation で変換したときに Yaw と Pitch の度数が同じ意味になることは実機記録で見えている（[FromRotation](FromRotation.md)）。
- [MakeRotation](MakeRotation.md)（軸と角度、ラジアン）とは符号の約束の説明が違う（digest の注記）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
LookDownRight()<reads>:rotation = MakeRotationFromYawPitchRollDegrees(90.0, -30.0, 0.0)
```

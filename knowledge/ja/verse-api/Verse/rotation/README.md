# rotation

> 要約: An abstract representation of an orientation change in 3d-space.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@import_as("/*.FVRotation")
# An abstract representation of an orientation change in 3d-space.
rotation<native><public> := struct<concrete><predicts><uht_comparable>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetYawPitchRollRadians](GetYawPitchRollRadians.md)（拡張） | Makes a `tuple(float, float, float)` with three elements: * *yaw* of `rotation` in radians * *pitch* of `rotation` in ra |
| [GetYawPitchRollDegrees](GetYawPitchRollDegrees.md)（拡張） | Degrees version of `GetYawPitchRollRadians`. |
| [GetEulerRadians](GetEulerRadians.md)（拡張） | Makes a `tuple(float, float, float)` with three elements: * *left axis* `rotation` in radians * *up axis* of `rotation` |
| [GetEulerDegrees](GetEulerDegrees.md)（拡張） | Degrees version of `GetEulerRadians`. |
| [GetAxis](GetAxis.md)（拡張） | Makes a `vector3` from the axis of `rotation` for an right-handed angle. If `rotation` is nearly identity, this will ret |
| [GetAngleRadians](GetAngleRadians.md)（拡張） | Returns the radians of right-handed `rotation` around the axis of `rotation`. See also `GetAxis`. |
| [GetAngleDegrees](GetAngleDegrees.md)（拡張） | Degrees version of GetAngleRadians |
| [Invert](Invert.md)（拡張） | Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`. |
| [IsFinite](IsFinite.md)（拡張） | Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`. |
| [GetForwardAxis](GetForwardAxis.md)（拡張） | Makes a unit `vector3` pointing in the *forward* rotated direction. This is equivalent to: `vector3{Forward:=1.0, Left:= |
| [GetLeftAxis](GetLeftAxis.md)（拡張） | Makes a unit `vector3` pointing in the *left* rotated direction. This is equivalent to: `vector3{Forward:=0.0, Left:=1.0 |
| [GetUpAxis](GetUpAxis.md)（拡張） | Makes a unit `vector3` pointing in the *up* rotated direction. This is equivalent to: `vector3{Forward:=0.0, Left:=0.0, |

## 仕様
### 内部表現
- 四元数は UE の座標（X=Forward、Y=Right、Z=Up）で持つ。Verse の `vector3` との変換は `Forward=X`、`Left=-Y`、`Up=Z`（`ToDVector` / `FromDVector`）。
| 作り方 | +90 度で | 回転の軸（右ねじ） |
|---|---|---|
| `MakeRotationDegrees(Up, 90)` | Forward → Left | +Up |
| `MakeRotationDegrees(Left, 90)` | Forward → -Up（下を向く）、Up → Forward | +Left |
| `MakeRotationDegrees(Forward, 90)` | Left → Up | +Forward |
| `MakeRotationFromYawPitchRollDegrees(90, 0, 0)`（Yaw） | Forward → -Left（右を向く） | Down（= -Up） |
| `MakeRotationFromYawPitchRollDegrees(0, 90, 0)`（Pitch） | Forward → Up（上を向く） | Right（= -Left） |
| `MakeRotationFromYawPitchRollDegrees(0, 0, 90)`（Roll） | Left → Up | +Forward |
| `MakeRotationFromEulerDegrees(L, U, F)` | 各軸とも `MakeRotationDegrees` と同じ向き | +Left・+Up・+Forward |
- Yaw と Pitch は Euler（軸と角度）の向きと逆。Yaw 90 は `MakeRotationDegrees(Up, -90)` と同じ、Pitch 90 は `MakeRotationDegrees(Left, -90)` と同じ。
### 組み合わせの順番
- `MakeRotationFromYawPitchRollDegrees(Y, P, R)` = `MakeRotationDegrees(Forward, R) * MakeRotationDegrees(Left, -P) * MakeRotationDegrees(Up, -Y)`（Roll を先に当て、最後に Yaw。どれも固定の軸まわり）。
- `MakeRotationFromEulerDegrees(L, U, F)` = `MakeRotationDegrees(Left, L) * MakeRotationDegrees(Up, U) * MakeRotationDegrees(Forward, F)`（Left を先に当て、最後に Forward）。
- 2 つは順番も符号も違うので、同じ 3 つの数を入れても別の回転になる。
### 演算子
| 書き方 | 意味 |
|---|---|
| `V * R`（`vector3 * rotation`） | ベクトル V を R で回す |
| `A * B`（`rotation * rotation`） | A のあとに B を当てる回転 |
| `R * V`（`rotation * vector3`） | v43.12 時点では無い（3509） |
| `A = B` | 四元数の 4 成分をそれぞれ比べる（`UE::PreciseFPEqual`）。q と -q は同じ回転でも等しくならない。NaN を含む回転どうしは等しい |
### 作る関数・読む関数
| 作る | 読む |
|---|---|
| [MakeRotationRadians](../SpatialMath/MakeRotationRadians.md) / [MakeRotationDegrees](../SpatialMath/MakeRotationDegrees.md)（軸と角度） | [GetAxis](GetAxis.md) ・ [GetAngleRadians](GetAngleRadians.md) / [GetAngleDegrees](GetAngleDegrees.md) |
| [MakeRotationFromYawPitchRollRadians](../SpatialMath/MakeRotationFromYawPitchRollRadians.md) / [Degrees](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md) | [GetYawPitchRollRadians](GetYawPitchRollRadians.md) / [GetYawPitchRollDegrees](GetYawPitchRollDegrees.md) |
| [MakeRotationFromEulerRadians](../SpatialMath/MakeRotationFromEulerRadians.md) / [Degrees](../SpatialMath/MakeRotationFromEulerDegrees.md) | [GetEulerRadians](GetEulerRadians.md) / [GetEulerDegrees](GetEulerDegrees.md) |
| [IdentityRotation](../SpatialMath/IdentityRotation.md) | [GetForwardAxis](GetForwardAxis.md) ・ [GetLeftAxis](GetLeftAxis.md) ・ [GetUpAxis](GetUpAxis.md) |
| [MakeShortestRotationBetween](../SpatialMath/MakeShortestRotationBetween.md)（2 つのベクトル） | [AngularDistanceRadians](../SpatialMath/AngularDistanceRadians.md) / [Degrees](../SpatialMath/AngularDistanceDegrees.md) ・ [Distance](../SpatialMath/Distance.md) |
| [Slerp](../SpatialMath/Slerp.md) ・ [Invert](Invert.md) ・ `*` | [IsFinite](IsFinite.md) ・ [ToString](../SpatialMath/ToString.md) |
### 読み戻したときの範囲
| 関数 | 範囲 | 特別な場合 |
|---|---|---|
| `GetAngleDegrees` | 0〜360 | 180 を超えても 0〜180 に直さない |
| `GetYawPitchRollDegrees` | Yaw・Roll は -180〜180、Pitch は -90〜90 | Pitch が約 ±89.92 度を超えると Pitch を ±90、Roll を 0 にそろえる |
| `GetEulerDegrees` | Left・Forward は -180〜180、Up は -90〜90 | Up がちょうど ±90 だと Left と Forward が 0 になり、元の回転に戻らない |
### 別のパッケージの型
- `/UnrealEngine.com/Temporary/SpatialMath` にも `rotation` がある（X/Y/Z の座標、→ [UnrealEngine/rotation](../../UnrealEngine/rotation/README.md)）。別の型なので、変換は [FromRotation](../../UnrealEngine/SpatialMath/FromRotation.md)（両方向の多重定義）を使う。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `rotation の = 比較（Identity と YPR(0,0,0) / YPR(360,0,0)）と ToString` → `identityEq=true yaw360Eq=true str={Axis = {Forward = 0.000000, Left = 0.000000, Up = -1.000000}, Angle = 90.000000}`

## 注意点
- `=` は四元数をそのまま比べる。軸と角度で 360 度回した回転（四元数が -1 倍）や、計算の丸めが違う回転は、同じ向きでも false になる。「同じ向きか」は `AngularDistanceDegrees(A, B) < 許容値` で比べる。
- `YPR` は角度の 360 度の巻き（winding）を内部で取り除くので、`YPR(360,0,0) = IdentityRotation()` は true。軸と角度・Euler は取り除かない。
- `A * B` は「A のあとに B」。行列の掛け算（右から先に当てる）と逆なので、ほかのエンジンから移すときに注意。
- `R * V` は書けない。必ず `V * R`。
- `/UnrealEngine.com/Temporary/SpatialMath` の `rotation` とは別の型。そのままは代入できない。

## 例
```verse
using { /Verse.org/SpatialMath }

# A を先に、B を後に当てる
ApplyAThenB(V:vector3, A:rotation, B:rotation)<reads>:vector3 = V * (A * B)

# From から To への相対回転（From * Rel = To）
RelativeRotation(From:rotation, To:rotation)<reads>:rotation = From.Invert() * To
```

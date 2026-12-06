# transform

> 要約: スケール・回転・平行移動をこの順で適用した組み合わせを表す構造体 `transform`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# A combination of scale, rotation, and translation, applied in that order.
(/UnrealEngine.com/Temporary/SpatialMath:)transform<native><public> := struct<concrete><computes>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Scale` `@editable` | `Scale<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}` | The scale of this `transform`. |
| `Rotation` `@editable` | `Rotation<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}` | The rotation of this `transform`. |
| `Translation` `@editable` | `Translation<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}` | The location of this `transform`. |

## 仕様
### `/Verse.org/SpatialMath` との対応

## 注意点
- `/Verse.org` の transform は `transform{}` の Scale が (1, 1, 1) と UEFN 実機で確かめられている（[../../Verse/transform/README.md](../../Verse/transform/README.md) の）。こちらの `transform{}` の既定値は未検証。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExTr(P:vector3)<reads>:vector3 =
    T := transform{Translation := vector3{X := 100.0}, Scale := vector3{X := 2.0, Y := 2.0, Z := 2.0}}
    TransformVector(T, P)
```

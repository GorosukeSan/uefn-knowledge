# contact_point

> 要約: contact_point
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
contact_point<native><public> := struct<epic_internal>:
    ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactImpulse<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactDepth<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ContactPosition` | `ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` |  |
| `ContactNormal` | `ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` |  |
| `ContactImpulse` | `ContactImpulse<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` |  |
| `ContactDepth` | `ContactDepth<native><public>:float = external {}` |  |

## 宣言
```verse
# /Verse.org/SceneGraph
@available {MinUploadedAtFNVersion := 4300}
@experimental
contact_point<native><public> := struct<epic_internal>:
    ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    ContactImpulse<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
    ContactDepth<native><public>:float = external {}
```

## フィールド
| フィールド | 内容（digest にコメントがないので名前からの推測。未検証） |
|---|---|
| `ContactPosition` | 接触点のワールド位置 |
| `ContactNormal` | 接触面の法線 |
| `ContactImpulse` | 接触で生じた衝撃（力積） |
| `ContactDepth` | めり込みの深さ |

## 関連
- [collision_hit](../collision_hit/README.md)

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 最も深くめり込んだ接触点の深さ
MaxDepth(H:collision_hit):float =
    var Deepest:float = 0.0
    for (P : H.ContactPoints):
        if (P.ContactDepth > Deepest):
            set Deepest = P.ContactDepth
    Deepest
```

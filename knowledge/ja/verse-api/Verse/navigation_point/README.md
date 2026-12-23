# navigation_point

> 要約: A place where a path segment starts or ends.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# A place where a path segment starts or ends.
navigation_point<public> := class<unique><castable><epic_internal>:
    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # The point's world position, in centimeters.
    Position<public>:(/Verse.org/SpatialMath:)vector3
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Position` | `Position<public>:(/Verse.org/SpatialMath:)vector3` | The point's world position, in centimeters. |

## 実機での挙動
（未検証）

## 仕様
- UEFN 実機の記録: 出発点の `Position` は `(L=-3.283064, U=102.849461, F=-245.795120)`。入力の位置が、そのまま始点・終点の `Position` に出る。

## 例
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Up(P:navigation_point):float =
    P.Position.Up
```

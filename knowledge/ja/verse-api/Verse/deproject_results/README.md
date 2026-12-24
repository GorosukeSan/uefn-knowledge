# deproject_results

> 要約: ビューポート座標を逆投影して得たワールド空間のレイ。原点 `Origin` と方向 `Direction` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Holds the world-space ray produced by deprojecting a viewport coordinate.
deproject_results<native><public> := struct:
    # World space position of the camera (the ray's origin). This is the camera eye point, not the near plane — a trace starting here may intersect geometry between the camera and the near plane that is not visible on screen. Use collision filtering to ignore the player pawn, or advance the start point along Direction past the near clip distance.
    Origin<native>:(/Verse.org/SpatialMath:)vector3

    # Normalized world space direction vector of the ray, pointing from the camera through the given viewport coordinate into the scene.
    Direction<native>:(/Verse.org/SpatialMath:)vector3
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Origin` | `Origin<native>:(/Verse.org/SpatialMath:)vector3` | カメラのワールド空間の位置（ray の始点）。これはニア面ではなくカメラの視点なので、ここから始めるトレースは、カメラとニア面の間にある画面に映らないジオメトリに当たることがある。衝突フィルタでプレイヤーの pawn を無視するか、始点を Direction に沿ってニアクリップ距離より先へ進める。 |
| `Direction` | `Direction<native>:(/Verse.org/SpatialMath:)vector3` | カメラから指定した viewport 座標を通ってシーンへ向かう、ray の正規化されたワールド空間の方向ベクトル。 |

## 例
```verse
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }

# カメラから 10m 先の点
FarPoint(R:deproject_results):vector3 =
    R.Origin + R.Direction * 1000.0
```

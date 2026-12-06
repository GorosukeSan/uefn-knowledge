# deproject_results

> 要約: ビューポート座標を逆投影して得たワールド空間のレイ。原点 `Origin` と方向 `Direction` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Input`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Holds the world-space ray produced by deprojecting a viewport coordinate.
deproject_results<native><public> := struct:
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Origin` | `Origin<native>:(/Verse.org/SpatialMath:)vector3` | World space position of the camera (the ray's origin). This is the camera eye point, not the near plane — a trace starting here may intersect geometry between t |
| `Direction` | `Direction<native>:(/Verse.org/SpatialMath:)vector3` | Normalized world space direction vector of the ray, pointing from the camera through the given viewport coordinate into the scene. |

# player.ProjectWorldToViewport

> 要約: ワールド座標を画面座標に変換する（画面の外・後ろなら失敗）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Transforms a 3D world position to viewport space coordinates in centimeters. Returns a vector3 where `Left` is the horizontal viewport coordinate (positive is rightward from the screen's top-left corner) and `Up` is the vertical viewport coordinate (positive is upward, so a point below the top of the screen has a negative `Up`). `Forward` is always 0 because viewport coordinates are 2D. Fails if the world position is behind the camera.
(Player:player).ProjectWorldToViewport<native><public>(WorldPosition:(/Verse.org/SpatialMath:)vector3)<decides><reads>:(/Verse.org/SpatialMath:)vector3
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `player` の値に対して `X.ProjectWorldToViewport(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自分のキャラクター位置と、真下の遠い点を変換` → `self={Forward = 0.000000, Left = 20.146435, Up = -22.774498} far={Forward = 0.000000, Left = 27.889118, Up = -6410.112507}`

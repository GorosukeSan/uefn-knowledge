# player.DeprojectViewportToWorld

> 要約: 画面座標をワールドの位置と向きに変換する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Transforms the given viewport space coordinates into 3D world origin and direction vectors. ViewportPosition is in centimeters: `Left` is the horizontal coordinate (positive rightward from the top-left corner) and `Up` is the vertical coordinate (positive upward, negative for points below the top of the screen). Only the `Left` and `Up` components are used; `Forward` is intentionally ignored because depth is unknown at the point of screen interaction — trace the returned ray against scene geometry to determine the world-space hit point at the correct depth.
(Player:player).DeprojectViewportToWorld<native><public>(ViewportPosition:(/Verse.org/SpatialMath:)vector3)<reads>:deproject_results
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `player` の値に対して `X.DeprojectViewportToWorld(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面中央 (0.5, 0.5) を変換` → `origin={Forward = -452.252363, Left = -114.368019, Up = 175.581000} dir={Forward = 0.475587, Left = 0.805860, Up = 0.352714}`

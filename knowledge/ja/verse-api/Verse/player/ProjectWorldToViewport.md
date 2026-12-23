# player.ProjectWorldToViewport

> 要約: ワールド座標を画面座標に変換する（画面の外・後ろなら失敗）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Simulation`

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
- 確認済み（v44.00 実機、DeprojectViewportToWorld での往復の差 0 と、背後の点で失敗すること）: `視点の transform・UE 版の視点・画面との変換を比べる` → 視点の正面の点は (Left 25.4, Up -14.2875)

## 仕様
- 実機: 自分のキャラクター位置と、真下の遠い点を変換すると `Forward = 0`、`Left` は 20.1 と 27.9 とほぼ同じで、`Up` は -22.8 と -6410.1 に離れた（片側だけ確認）。

## 例
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# ワールドの点が画面のどこにあるか（カメラの後ろなら false）
OnScreenPosition(P:player, World:vector3):?vector3 =
    option{P.ProjectWorldToViewport[World]}
```

# camera_projection_mode

> 要約: カメラの投影方法（Perspective / Orthographic）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Describes the projection mode of a camera: Perspective, or Orthographic.
camera_projection_mode<native><public> := enum<open>:
    # Perspective projection, where objects further from the camera appear smaller. Field of view is controlled by `perspective_camera_component.FieldOfView`.
    Perspective
    # Orthographic projection, where objects appear the same size regardless of their distance from the camera. Visible width is controlled by `orthographic_camera_component.OrthographicProjectionWidth`.
    Orthographic
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- `<native><public>`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_state の ProjectionMode（指定したとき / 既定）` → `set=Orthographic default=Perspective`
- 片側だけ確認（v44.00 実機）: `Orthographic の camera_state を基底 modifier に通して ProjectionMode と幅` → `ortho=Orthographic width=300.000000 equalPersp=f`

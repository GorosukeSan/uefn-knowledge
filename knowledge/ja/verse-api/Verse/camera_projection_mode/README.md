# camera_projection_mode

> 要約: カメラが遠近を付けて写すか、付けずに写すかを表す列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
自作の[camera_modifier](../camera_modifier/README.md)で、[camera_state](../camera_state/README.md)の`ProjectionMode`を読んだり変えたりするときに使います。カメラを置くだけなら、この型は要りません。`perspective_camera_component`か`orthographic_camera_component`を選べば決まります。

| 値 | 写り方 | 広さを決めるもの |
| --- | --- | --- |
| `Perspective` | 遠くの物ほど小さい | `perspective_camera_component`の`FieldOfView` |
| `Orthographic` | 距離が変わっても同じ大きさ | `orthographic_camera_component`の`OrthographicProjectionWidth` |

## 使い方
```verse
# 遠近を付けないカメラのときだけ、写る幅を使う
if (State.ProjectionMode = camera_projection_mode.Orthographic):
    VisibleWidth := State.OrthographicProjectionWidth
```

## 動きと注意点
- `camera_state`を作るときに`ProjectionMode`を書かないと、`Perspective`になります（v44.00）。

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

## 関連
- [camera_state](../camera_state/README.md)
- [orthographic_camera_component](../orthographic_camera_component/README.md)

# camera_transition_initial_orientation

> 要約: 切り替わった先のカメラが、最初にどちらを向くかを表す列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
v44.10の時点では、この値を渡せる公開の関数やフィールドがありません。[camera_transition](../camera_transition/README.md)で決められるのは、`Blend`と`Duration`の二つです。切り替えた後の向きをそろえたい場合は、カメラの`entity`の向きをコードで合わせます。

| 値 | 最初の向き |
| --- | --- |
| `PreviousYawPitch` | 前のカメラと同じ向き |
| `PreviousAbsoluteTarget` | 前のカメラが最後に見ていた場所へ向く |
| `PreviousRelativeTarget` | 前のカメラが最後に見ていた場所を、その後の移動と回転の分だけずらして向く |

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Controls the initial orientation of the incoming camera when a `camera_transition` starts.
camera_transition_initial_orientation<native><public> := enum<open>:
    # Orient the incoming camera in the same direction as the outgoing camera.
    PreviousYawPitch
    # Make the incoming camera point at the same target as the outgoing camera's target on its last frame.
    PreviousAbsoluteTarget
    # Make the incoming camera point at the outgoing camera's target on its last frame, offset by how much the camera's context has moved and turned since that frame.
    PreviousRelativeTarget
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 関連
- [camera_transition](../camera_transition/README.md)

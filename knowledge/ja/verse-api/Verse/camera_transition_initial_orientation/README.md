# camera_transition_initial_orientation

> 要約: `camera_transition` 開始時に、入ってくるカメラの初期向きをどうするかを決める列挙型（`enum<open>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Controls the initial orientation of the incoming camera when a `camera_transition` starts.
camera_transition_initial_orientation<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 値
```verse
PreviousYawPitch  # Orient the incoming camera in the same direction as the outgoing camera.
PreviousAbsoluteTarget  # Make the incoming camera point at the same target as the outgoing camera's target on its last frame.
PreviousRelativeTarget  # Make the incoming camera point at the outgoing camera's target on its last frame, offset by how much the camera's context has moved and turned since that frame.
```

## 注意点
- 実験的（`@experimental`）な機能。

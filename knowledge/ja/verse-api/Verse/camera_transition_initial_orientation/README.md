# camera_transition_initial_orientation

> 要約: `camera_transition` 開始時に、入ってくるカメラの初期向きをどうするかを決める列挙型（`enum<open>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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

## 挙動のまとめ
- 値は `=` で比べられる（同じ値どうしは一致、違う値は不一致）（片側だけ確認（v44.00 実機））。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_transition_initial_orientation の値を case で名前にする・= で比べる` → `a=PreviousYawPitch b=PreviousRelativeTarget equal=f self=t`

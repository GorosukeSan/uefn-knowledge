# fort_auto_rotate_camera_modifier_settings

> 要約: ブームアームカメラモディファイアの自動回転設定。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Auto-rotation settings for a boom arm camera modifier.
fort_auto_rotate_camera_modifier_settings<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `IsEnabled` `@editable` | `var IsEnabled<native><public>:logic = external {}` | Whether to enable auto-rotation |
| `Direction` `@editable` | `Direction<native><public>:fort_camera_auto_rotate_direction = external {}` | The direction to re-align towards |
| `WaitTime` `@editable` | `WaitTime<native><public>:float = external {}` | The time in seconds, to wait before re-aligning. |
| `DisableThreshold` `@editable` | `DisableThreshold<native><public>:float = external {}` | The minimum player-induced/manual rotation in radians, to deactivate auto-rotation. |
| `ShouldAutoRotateYaw` `@editable` | `ShouldAutoRotateYaw<native><public>:logic = external {}` | Whether to auto-rotate yaw. |
| `ShouldAutoRotatePitch` `@editable` | `ShouldAutoRotatePitch<native><public>:logic = external {}` | Whether to auto-rotate pitch. |
| `InterpolationSettings` `@editable` | `InterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}` | Interpolation settings to use when re-aligning towards the auto-rotate direction. |

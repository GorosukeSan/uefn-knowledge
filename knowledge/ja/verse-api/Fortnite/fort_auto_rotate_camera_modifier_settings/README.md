# fort_auto_rotate_camera_modifier_settings

> 要約: ブームアームカメラモディファイアの自動回転設定。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Auto-rotation settings for a boom arm camera modifier.
fort_auto_rotate_camera_modifier_settings<native><public> := class<concrete>:
    @editable
    # Whether to enable auto-rotation
    var IsEnabled<native><public>:logic = external {}

    @editable
    # The direction to re-align towards
    Direction<native><public>:fort_camera_auto_rotate_direction = external {}

    @editable
    # The time in seconds, to wait before re-aligning.
    WaitTime<native><public>:float = external {}

    @editable
    # The minimum player-induced/manual rotation in radians, to deactivate auto-rotation.
    DisableThreshold<native><public>:float = external {}

    @editable
    # Whether to auto-rotate yaw.
    ShouldAutoRotateYaw<native><public>:logic = external {}

    @editable
    # Whether to auto-rotate pitch.
    ShouldAutoRotatePitch<native><public>:logic = external {}

    @editable
    # Interpolation settings to use when re-aligning towards the auto-rotate direction.
    InterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}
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

## 挙動のまとめ
- 既定値: IsEnabled false・Direction Facing・WaitTime 1.0 秒・DisableThreshold 0.000175 rad（約 0.01 度）・ShouldAutoRotateYaw / Pitch true・InterpolationSettings は基底の `fort_camera_value_interpolation_settings`（確認済み（v44.00 実機）: boom arm の既定 と単独で作った既定）。
- WaitTime（秒）待ってから Direction の向きへ戻す。プレイヤーが DisableThreshold（rad）以上回すと止まる（digest）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `boom arm の既定の AutoRotateSettings の各値` → `enabled=f dir=Facing wait=1.000000 threshold=0.000175 yaw=t pitch=t interp=base`
- 片側だけ確認（v44.00 実機）: `fort_auto_rotate_camera_modifier_settings を作って値を入れ、IsEnabled を set、boom arm に渡して読む` → `set enabledAfterSet=f dir=Movement wait=2.500000 interp=damper(3.000000) viaBoom=Movement standaloneDefault=Facing/1.000000`
- 片側だけ確認（v44.00 実機）: `boom arm の自動回転（Facing、待ち 0.5 秒）: キャラを yaw 90 へ向けた後の視点の向き。自動回転なしと比べる` → ` auto0: start=(0,100,-400)y0p0 turned: (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 | auto1: start=(-2583,-79,3282)y0p0 turned: (-2583,-79,3282)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 (0,100,-400)y0p0 |`
- 片側だけ確認（v44.00 実機）: `boom arm の自動回転（待ち 0.5 秒）に補間を入れて、東（D）へ 4 秒走る: critical damper で 4 種類の向き、pop で 2 種類` → `done`
- 確認済み（v44.00 実機、GetGlobalViewTransform と画面）: 有効にして東へ 4 秒走らせても、視点の yaw は 0 のまま（Direction 4 種類、補間は既定・critical damper・pop）。入力は ApplyInput。

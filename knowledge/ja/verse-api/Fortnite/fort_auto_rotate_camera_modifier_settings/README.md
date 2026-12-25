# fort_auto_rotate_camera_modifier_settings

> 要約: プレイヤーが視点を動かしていないときに、カメラの向きを自動で戻すための設定です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
[fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)の`AutoRotateSettings`に入れます。digestによると、`WaitTime`の秒数だけ操作が無いと、`Direction`の向きへ戻し始めます。

ただし、v44.00で試したときは、有効にしてもカメラが回りませんでした。これを前提に操作を決める前に、使うバージョンで動くか確かめてください。

## 使い方
```verse
AutoRotateSettings := fort_auto_rotate_camera_modifier_settings:
    IsEnabled := true
    Direction := fort_camera_auto_rotate_direction.Movement
    WaitTime := 2.0
```

## 動きと注意点
- v44.00で回らなかったときは、待ち時間を0.5秒にし、4種類の`Direction`をそれぞれ設定して、キャラクターを4秒走らせました。走る操作はコードから入力しています。
- デフォルトは無効で、`Direction`は`Facing`、`WaitTime`は1秒、左右と上下はどちらも回す設定です（v44.00）。
- `DisableThreshold`の単位はラジアンです。デフォルトは約0.000175（0.01度）なので、少しでも視点を動かすと止まる設定です（v44.00）。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `IsEnabled` `@editable` | `logic` | 自動で戻すか。 |
| `Direction` `@editable` | `fort_camera_auto_rotate_direction` | どの向きへ戻すか。 |
| `WaitTime` `@editable` | `float` | 戻し始めるまでの秒数。 |
| `DisableThreshold` `@editable` | `float` | プレイヤーがこれ以上視点を回したら止める（ラジアン）。 |
| `ShouldAutoRotateYaw` `@editable` | `logic` | 左右の向きを戻すか。 |
| `ShouldAutoRotatePitch` `@editable` | `logic` | 上下の向きを戻すか。 |
| `InterpolationSettings` `@editable` | `fort_camera_value_interpolation_settings` | 戻すときの補間。 |

## 関連
- [fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)
- [fort_camera_auto_rotate_direction](../fort_camera_auto_rotate_direction/README.md)
- [fort_camera_value_interpolation_settings](../fort_camera_value_interpolation_settings/README.md)

# fort_camera_auto_rotate_direction

> 要約: カメラを自動で戻すときに、どの向きへ戻すかを表す列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
[fort_auto_rotate_camera_modifier_settings](../fort_auto_rotate_camera_modifier_settings/README.md)の`Direction`に入れます。digestには、それぞれの値の説明がありません。

| 値 | 名前が指す向き |
| --- | --- |
| `Facing` | 体が向いている方向（デフォルト） |
| `Movement` | 移動している方向 |
| `MovementOrFacing` | 移動の方向か、体の向き |
| `GlobalForward` | ワールドの前方向 |

## 動きと注意点
- v44.00では、4種類のどれを選んでも、走るキャラクターに合わせてカメラは回りませんでした（[試した条件](../fort_auto_rotate_camera_modifier_settings/README.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
fort_camera_auto_rotate_direction<native><public> := enum<open>:
    Facing
    Movement
    MovementOrFacing
    GlobalForward
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [fort_auto_rotate_camera_modifier_settings](../fort_auto_rotate_camera_modifier_settings/README.md)
- [fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)

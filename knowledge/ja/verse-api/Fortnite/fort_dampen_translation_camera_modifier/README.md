# fort_dampen_translation_camera_modifier

> 要約: カメラの移動を、ばねのように遅れて追いかけさせてなめらかにする、v43.12までのmodifier。
> 対象: UEFN v43.12 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

v44.00のdigestから無くなりました。同じ働きの代わりはありません。

## 使っていた場合の直し方
上下の揺れだけを抑えて、横はすぐ追いかける、のように軸ごとに変えられました。この型が残っているコードは、v44.00からエラー3506になります。その行は外してください。

動きの急な変化を和らげたいだけなら、[fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)の`BoomLengthInterpolationSettings`や、[fort_collision_push_camera_modifier](../fort_collision_push_camera_modifier/README.md)の`PushInterpolationSettings`が使えます。腕の長さや壁から押し出す動きに、[臨界減衰](../fort_critical_damper_camera_value_interpolation_settings/README.md)の補間を掛けられます。ただし、カメラの移動そのものをなめらかにする設定ではありません。

カメラ全体の組み立て方は[SceneGraphCamera](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)にまとめています。

## 宣言（v43.12まで）
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Camera modifier that smooths the camera's movement using a critically damped spring. Each axis is damped independently, so a camera can lag behind vertically while tracking laterally without delay. A damping factor of zero leaves that axis undamped.
fort_dampen_translation_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## v43.12までのフィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ForwardDampingFactor` `@editable` | `var ForwardDampingFactor<native><public>:float = external {}` | Forward軸方向のカメラの動きにかける減衰係数。 |
| `LeftDampingFactor` `@editable` | `var LeftDampingFactor<native><public>:float = external {}` | Left軸方向のカメラの動きにかける減衰係数。 |
| `UpDampingFactor` `@editable` | `var UpDampingFactor<native><public>:float = external {}` | Up軸方向のカメラの動きにかける減衰係数。 |
| `DampenSpace` `@editable` | `DampenSpace<native><public>:fort_camera_offset_space = external {}` | 減衰の軸を測る基準の空間。 |

## 関連
- [fort_dampen_rotation_camera_modifier](../fort_dampen_rotation_camera_modifier/README.md)

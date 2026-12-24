# fort_dampen_translation_camera_modifier

> 要約: v44.00で無くなり、今は使えないモディファイアです。v43.12までは、カメラの移動をばねのように少し遅らせて、なめらかにできました。
> 対象: UEFN v43.12 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

v44.10にも、同じ働きをする代わりのモディファイアはありません。

## 使っていた場合の直し方
上下の揺れだけを抑え、横の動きはすぐに追わせる、のように軸ごとに変えられました。v44.00からは、この型が残っていると「見つからない」というコンパイルエラーになるので、その行を外してください。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ForwardDampingFactor` `@editable` | `float` | 前後（Forward）の動きの減衰係数。 |
| `LeftDampingFactor` `@editable` | `float` | 左右（Left）の動きの減衰係数。 |
| `UpDampingFactor` `@editable` | `float` | 上下（Up）の動きの減衰係数。 |
| `DampenSpace` `@editable` | `fort_camera_offset_space` | 減衰の軸を測る基準の空間。 |

## 関連
- [fort_dampen_rotation_camera_modifier](../fort_dampen_rotation_camera_modifier/README.md)

# fort_dampen_rotation_camera_modifier

> 要約: v44.00で無くなり、今は使えないモディファイアです。v43.12までは、カメラの回転をばねのように少し遅らせて、なめらかにできました。
> 対象: UEFN v43.12 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

v44.10にも、同じ働きをする代わりのモディファイアはありません。

## 使っていた場合の直し方
左右の向きはゆっくり、上下の向きはすぐに追わせる、のように軸ごとに変えられました。v44.00からは、この型が残っていると「見つからない」というコンパイルエラーになるので、その行を外してください。

動きの急な変化を和らげたいだけなら、[fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)の`BoomLengthInterpolationSettings`や、[fort_collision_push_camera_modifier](../fort_collision_push_camera_modifier/README.md)の`PushInterpolationSettings`が使えます。腕の長さや壁から押し出す動きに、[臨界減衰](../fort_critical_damper_camera_value_interpolation_settings/README.md)の補間を掛けられます。ただし、カメラの回転そのものをなめらかにする設定ではありません。

カメラ全体の組み立て方は[SceneGraphCamera](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)にまとめています。

## 宣言（v43.12まで）
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Camera modifier that smooths the camera's rotation using a critically damped spring. Each axis is damped independently, so a camera can ease into a new yaw while pitching immediately. A damping factor of zero leaves that axis undamped.
fort_dampen_rotation_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## v43.12までのフィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `YawDampingFactor` `@editable` | `float` | 左右の向き（yaw）の減衰係数。 |
| `PitchDampingFactor` `@editable` | `float` | 上下の向き（pitch）の減衰係数。 |
| `RollDampingFactor` `@editable` | `float` | 傾き（roll）の減衰係数。 |

## 関連
- [fort_dampen_translation_camera_modifier](../fort_dampen_translation_camera_modifier/README.md)

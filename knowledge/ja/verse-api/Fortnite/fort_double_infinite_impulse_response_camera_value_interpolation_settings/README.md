# fort_double_infinite_impulse_response_camera_value_interpolation_settings

> 要約: フィルターを二重に掛けて、とてもゆっくり動かす補間設定です。調整できる項目はありません。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
カメラをほとんど動かしたくない場面向けです。追いつく時間を決めたい場合は、[fort_critical_damper_camera_value_interpolation_settings](../fort_critical_damper_camera_value_interpolation_settings/README.md)を使います。

## 使い方
```verse
BoomLengthInterpolationSettings := fort_double_infinite_impulse_response_camera_value_interpolation_settings{}
```

## 動きと注意点
- v44.00でブームアームの対象を500 cm先へ動かすと、2秒で約20 cmしか動きませんでした。動き回る相手を追うカメラには向きません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Double infinite impulse response filter interpolator.
fort_double_infinite_impulse_response_camera_value_interpolation_settings<public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [fort_infinite_impulse_response_camera_value_interpolation_settings](../fort_infinite_impulse_response_camera_value_interpolation_settings/README.md)
- [6種類の比較の表](../fort_boom_arm_camera_modifier/README.md)

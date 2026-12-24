# fort_infinite_impulse_response_camera_value_interpolation_settings

> 要約: フィルターで値をなめらかにする補間設定です。調整できる項目はありません。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
細かい揺れをならす程度に使います。追いつく時間を決めたい場合は、[fort_critical_damper_camera_value_interpolation_settings](../fort_critical_damper_camera_value_interpolation_settings/README.md)を使います。

## 使い方
```verse
BoomLengthInterpolationSettings := fort_infinite_impulse_response_camera_value_interpolation_settings{}
```

## 動きと注意点
- v44.00でブームアームの対象を500 cm先へ動かすと、2秒たっても約80 cm足りませんでした。大きく動く相手を追うカメラには遅すぎます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Infinite impulse response filter interpolator.
fort_infinite_impulse_response_camera_value_interpolation_settings<public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [fort_double_infinite_impulse_response_camera_value_interpolation_settings](../fort_double_infinite_impulse_response_camera_value_interpolation_settings/README.md)
- [6種類の比較の表](../fort_boom_arm_camera_modifier/README.md)

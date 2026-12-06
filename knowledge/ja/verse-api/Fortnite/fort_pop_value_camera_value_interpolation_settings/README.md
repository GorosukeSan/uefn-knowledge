# fort_pop_value_camera_value_interpolation_settings

> 要約: 目標値へ即座に切り替える単純な値の補間設定。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A simple value interpolator that immediately "pops" to the target value.
fort_pop_value_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

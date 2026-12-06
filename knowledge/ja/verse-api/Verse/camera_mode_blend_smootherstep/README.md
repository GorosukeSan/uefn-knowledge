# camera_mode_blend_smootherstep

> 要約: smootherstep 関数で2つのカメラモード間をブレンドする `camera_mode_blend`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera mode blend that uses the smootherstep function to blend between the two camera modes.
camera_mode_blend_smootherstep<native><public> := class<concrete>(camera_mode_blend):
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

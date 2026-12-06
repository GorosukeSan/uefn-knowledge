# camera_mode_blend_smoothstep

> 要約: smoothstep 関数で2つのカメラモード間をブレンドする `camera_mode_blend`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera mode blend that uses the smoothstep function to blend between the two camera modes.
camera_mode_blend_smoothstep<native><public> := class<concrete>(camera_mode_blend):
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

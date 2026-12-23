# camera_mode_blend_pop

> 要約: 対象のカメラモードへ即座に切り替える `camera_mode_blend`。補間は行わない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Instantly snap to target mode.
camera_mode_blend_pop<native><public> := class<concrete>(camera_mode_blend):
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

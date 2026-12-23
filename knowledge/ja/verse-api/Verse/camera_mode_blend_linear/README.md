# camera_mode_blend_linear

> 要約: 2つのカメラモードの間を線形に補間してブレンドする `camera_mode_blend`。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Linear blend between camera modes.
camera_mode_blend_linear<native><public> := class<concrete>(camera_mode_blend):
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `blend の派生どうしのキャスト（linear→基底 / linear→pop / smootherstep→smoothstep / orbit→linear）` → `linearIsBase=t linearIsPop=f smootherIsSmooth=f orbitIsLinear=f`

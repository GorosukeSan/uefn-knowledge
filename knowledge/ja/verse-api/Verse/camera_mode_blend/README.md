# camera_mode_blend

> 要約: カメラ遷移の補間方法の基底（pop / linear / smoothstep / smootherstep / orbit）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Configurable blend between two camera modes.
camera_mode_blend<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `各 camera_mode_blend を作ってキャストで種類を判定` → `base=base pop=pop linear=linear smooth=smoothstep smoother=smootherstep orbit=orbit`

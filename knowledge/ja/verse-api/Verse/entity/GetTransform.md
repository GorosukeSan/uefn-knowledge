# entity.GetTransform

> 要約: entity のグローバル transform を返す（origin として使うための関数）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the global transform of this entity so that it can be used directly as the origin of another entity. See `transform_component`.
GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(L=100,U=2000,F=300) に置いた entity と、ローカル (F=50) の子` → `get=(L=100.000000,U=2000.000000,F=300.000000) global=(L=100.000000,U=2000.000000,F=300.000000) child=(L=100.000000,U=2000.000000,F=350.000000)`
- 片側だけ確認（v44.00 実機）: `Yaw 90° と Scale 2 の entity / シーンに無い entity` → `rotDeg=90.000000 scaleF=2.000000 notInScene=(L=0.000000,U=0.000000,F=0.000000)`

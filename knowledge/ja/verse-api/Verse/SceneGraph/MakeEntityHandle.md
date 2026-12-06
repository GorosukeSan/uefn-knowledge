# SceneGraph.MakeEntityHandle

> 要約: entity を指す entity_handle を作る。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Returns a handle that refers to the `Target` entity.
MakeEntityHandle<constructor><public>(Target:entity)<computes>:entity_handle = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeEntityHandle(A).GetEntity[] / シーンから外した entity の handle` → `back=same removed=got`

# component_handle.GetComponent

> 要約: handle が指す component を型 `t` で返す。`mesh_part_handle` では当たったメッシュ（`mesh_component`）。体積を渡したクエリの Source 側と、メッシュでない相手（キャラクターなど）の Target 側では失敗する。
> 対象: UEFN v44.00 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/component_handle(t)`

## 宣言
```verse
# /Verse.org/SceneGraph/component_handle(t)
GetComponent<public>()<decides><reads>:t = external {}
```

## 引数・戻り値
- 引数なし。
- 戻り値: `t`（`mesh_part_handle` では `mesh_component`）。具体的なメッシュの型が欲しいときは `cube[C]` のようにキャストする。

## 失敗・効果
- `<decides>`。`<reads>` なので `<computes>` からは呼べない、`<transacts>` からは呼べる。
- 失敗するとき（確認済み（v43.12 実機））:
  - 体積（`collision_sphere` / `collision_point` など）を渡したクエリの `SourceMeshHandle`。このとき `SourceComponent` も false。
  - 相手がメッシュでない component のときの `TargetMeshHandle`（キャラクターに当てた）。`GetEntity[]` は成功する。
- 成功し続けるとき: 相手をシーンから外した後。返った component の `IsInScene[]` は失敗した。

## 実機での挙動（v43.12）
- entity 同士の Overlap / Sweep:
  - `SourceMeshHandle.GetComponent[]` = クエリを呼んだ entity のメッシュ。`overlap_hit.SourceComponent` と同じもの。
  - `TargetMeshHandle.GetComponent[]` = `TargetComponent` と同じもの。

## 注意点
- 外した後も返るので、保持した handle から取り出したら `IsInScene[]` を確かめる。

## 例
```verse
for (Hit : Self.Entity.FindOverlapHits()):
    if (MyMesh := Hit.SourceMeshHandle.GetComponent[], OtherMesh := Hit.TargetMeshHandle.GetComponent[]):
        # どの自分のメッシュが、どの相手のメッシュに重なったか
        OnPartOverlap(MyMesh, OtherMesh)
```

# entity_handle

> 要約: Refers to an entity without granting access to it.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to an entity without granting access to it.
entity_handle<public> := class<computes><epic_internal>:
    # Returns the entity this handle refers to. Fails if the entity is not accessible.
    GetEntity<public>()<decides><reads>:entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetEntity](GetEntity.md) | Returns the entity this handle refers to. Fails if the entity is not accessible. |

## 宣言
```verse
# /Verse.org/SceneGraph
@available {MinUploadedAtFNVersion := 4300}
# Refers to an entity without granting access to it.
entity_handle<public> := class<computes><epic_internal>:
    # Returns the entity this handle refers to. Fails if the entity is not accessible.
    GetEntity<public>()<decides><reads>:entity = external {}
```

## 関数
| 関数 | 内容 |
|---|---|
| [GetEntity](GetEntity.md) | 参照先の entity を返す。値が入っていなければ失敗 |

## 性質
- `<epic_internal>` のクラスなので、**構築も継承もできない**（確認済み（v43.12 実機）: `entity_handle{}` と `class(entity_handle)` がエラー 3593「epic_internal class constructor への不正アクセス」）。
- `<computes>` のクラス。比較できない（`<unique>` ではない）。等価判定や map のキーには使えない（エラー 3509）。
- 派生: `component_handle(t)` → `mesh_part_handle`。`mesh_part_handle` をこの型の引数に渡せる。逆に `mesh_part_handle[H]` で下位に戻せる。

## 手に入る場所
- `overlap_hit` / `sweep_hit` / `collision_hit` の `SourceMeshHandle` / `TargetMeshHandle`（型は `mesh_part_handle`）。
- v43.10 の digest で、それ以外にこの型を返す public API は無い。

## 関連
- `MeshPartHandle`
- [component_handle](../component_handle/README.md) / [mesh_part_handle](../mesh_part_handle/README.md)

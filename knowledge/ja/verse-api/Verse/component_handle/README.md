# component_handle

> 要約: Refers to a component of type `t` without granting access to it.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to a component of type `t` without granting access to it.
component_handle<public>(t:subtype(component)) := class<computes><epic_internal>(entity_handle):
    (/Verse.org/SceneGraph/component_handle:)SceneGraph_component_handle_Variance<private>():tuple(t, t) = external {}

    # Returns the component this handle refers to. Fails if it is unset or not accessible.
    GetComponent<public>()<decides><reads>:t = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SceneGraph_component_handle_Variance](SceneGraph_component_handle_Variance.md) |  |
| [GetComponent](GetComponent.md) | Returns the component this handle refers to. Fails if it is unset or not accessible. |

## 宣言
```verse
# /Verse.org/SceneGraph
@available {MinUploadedAtFNVersion := 4300}
# Refers to a component of type `t` without granting access to it.
component_handle<public>(t:subtype(component)) := class<computes><epic_internal>(entity_handle):
    (/Verse.org/SceneGraph/component_handle:)SceneGraph_component_handle_Variance<private>():tuple(t, t) = external {}

    # Returns the component this handle refers to. Fails if it is unset or not accessible.
    GetComponent<public>()<decides><reads>:t = external {}
```
- `SceneGraph_component_handle_Variance` は、型パラメータ `t` の変性（サブタイプとして扱えるか）を決めるための private な宣言と思われる。戻り値が `tuple(t, t)` で `t` は出力の位置だけにあるので、共変（`component_handle(cube)` を `component_handle(mesh_component)` として扱える）の可能性もある。どちらかは未検証（コンパイルで試していない）。

## 関数
| 関数 | 内容 |
|---|---|
| [GetComponent](GetComponent.md) | 参照先の component（型 `t`）を返す。未設定なら失敗 |
| [GetEntity](../entity_handle/GetEntity.md) | 継承。参照先の entity |

## 性質
- 構築・継承できない（`<epic_internal>`。基底と同じ）。
- フィールド `Component<epic_internal>:?t` がある。読もうとするとエラー 3593（確認済み（v43.12 実機））。
- `mesh_part_handle` をこの型（`component_handle(mesh_component)`）の引数に渡せる。`mesh_part_handle[H]` で戻せる。

## 関連
- `MeshPartHandle`
- [entity_handle](../entity_handle/README.md) / [mesh_part_handle](../mesh_part_handle/README.md)

# mesh_part_handle

> 要約: Refers to the mesh_component and optional mesh_part at one end of a sweep_hit, overlap_hit or collision_hit, without granting access to them.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to the mesh_component and optional mesh_part at one end of a sweep_hit, overlap_hit or collision_hit, without granting access to them.
mesh_part_handle<public> := class<computes><final><epic_internal>(component_handle(mesh_component)):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 宣言
```verse
# /Verse.org/SceneGraph
@available {MinUploadedAtFNVersion := 4300}
# Refers to the mesh_component and optional mesh_part at one end of a sweep_hit, overlap_hit or collision_hit, without granting access to them.
mesh_part_handle<public> := class<computes><final><epic_internal>(component_handle(mesh_component)):
```
```verse
mesh_part_handle<public> := class<computes><final><epic_internal>(component_handle(mesh_component)):
    @experimental
    GetMeshPart<epic_internal>()<reads><decides>:mesh_part = GetMeshPart_Internal[MeshPart?]
    @experimental
    MeshPart<epic_internal>:?mesh_part = false
```

## 関数
| 関数 | 使えるか（v43.10） | 内容 |
|---|---|---|
| [GetEntity](../entity_handle/GetEntity.md) | ○ | 端の entity |
| [GetComponent](../component_handle/GetComponent.md) | ○ | 端の `mesh_component`。メッシュでない端・体積クエリの Source 側では失敗 |
| GetMeshPart | ×（`<epic_internal>`） | 端の mesh_part。呼ぶとエラー 3593「epic_internal function への不正アクセス」（確認済み（v43.12 実機）。存在はする） |

## コンパイル時の制約（確認済み（v43.12 実機））
| ID | コード | 結果 |
|---|---|---|
| — | `mesh_part_handle{}` | エラー 3593（構築できない） |
| - | `class(entity_handle)` で継承 | エラー 3593 |
| — | `H1 = H2` | エラー 3509（comparable でない） |
| — | `[mesh_part_handle]int` | エラー 3509（map のキーにできない） |
| — | `H.Component` | エラー 3593（epic_internal のデータ） |
| - | `mesh_part_handle[EntityHandle]` / `mesh_part_handle[ComponentHandle]` | 通る（ダウンキャストできる） |
| 保持 | `var Kept:?mesh_part_handle = false` / `set Kept = option{Hit.TargetMeshHandle}` | 通る（保持できる） |

## 実機での挙動（v43.12）
- entity 同士: Source = 呼んだ entity とそのメッシュ、Target = 相手とそのメッシュ。
- 体積クエリの Source: component なし、entity は simulation entity。
- 外した相手の handle も読める。
- 片側だけ確認（v44.00 実機）: プレイヤー（fort_character）に当てた Overlap / Sweep では、プレイヤーの handle は 1 回のクエリに 1 つだけ。`GetEntity[]` = キャラの entity、`GetComponent[]` は失敗、TargetComponent はキャラ entity の transform_component。体の高さ・空中でも同じで、部位ごとには分かれない。
- 片側だけ確認（v44.00 実機）: 手に持った held item は別の handle（item の entity・`GetComponent[]` 成功 = item の mesh_component）。装備中でも地面に置いても同じ中身。

## 関連
- [entity_handle](../entity_handle/README.md) / [component_handle](../component_handle/README.md)
- [overlap_hit](../overlap_hit/README.md) / [sweep_hit](../sweep_hit/README.md) / [collision_hit](../collision_hit/README.md)

# basic_stackable_component

> 要約: `stackable_component` を継承するスタック可能コンポーネントの基本実装。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
basic_stackable_component<native><public> := class(stackable_component):
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `split_prefab_type` `@editable` | `split_prefab_type<native><public>:castable_concrete_subtype(entity) = external {}` | The prefab used when this entity merges with another or when it is split into a new instance. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Split](Split.md) |  |
| [CanMergeInto](CanMergeInto.md) | Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail. |

# basic_stackable_component

> 要約: `stackable_component` を継承するスタック可能コンポーネントの基本実装。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
basic_stackable_component<native><public> := class(stackable_component):
    @editable
    # The prefab used when this entity merges with another or when it is split into a new instance.
    split_prefab_type<native><public>:castable_concrete_subtype(entity) = external {}

    Split<override>(Amount:int)<transacts><decides>:entity = external {}

    # Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail.
    CanMergeInto<override>(TargetEntity:entity)<decides><reads>:void = external {}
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

## 仕様
- 既定の `entity` のままだと、`split_prefab_type{}` で作られる entity に `stackable_component` が付かず、`Split` の中の `GetComponent[stackable_component]` が失敗して全体が巻き戻る。プレハブ未設定では `Split[2]` が失敗し、`StackSize` は 5 のまま（UEFN 実機の記録）。
- 既定同士（どちらも `entity`）は合流できるが、`split_prefab_type` が違う相手へは失敗する。逆向きも失敗（UEFN 実機の記録: `sameDefault=ok toOtherPrefab=fail otherToA=fail`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Simulation }

potion := class<concrete>(entity){}

# 同じ種類（potion）どうしだけ重なる、最大 10 個のスタック
MakeStack(E:entity):basic_stackable_component =
    basic_stackable_component{Entity := E, StackSize := 3, MaxStackSize := option{10}, split_prefab_type := potion}
```

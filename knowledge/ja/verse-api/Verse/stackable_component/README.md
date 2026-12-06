# stackable_component

> 要約: エンティティに付けると他のエンティティとマージ（スタック）できるようになる抽象コンポーネント。スタックサイズ変更のイベントなどを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# A component that when attached to an entity allows for it to merge or 'stack' with other entities with compatible components.
stackable_component<native><public> := class<abstract><final_super>(component):
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StackSize` `@editable` | `var<private> StackSize<native><public>:int = external {}` | The current amount of this entity held in the stack. |
| `MaxStackSize` `@editable` | `var<private> MaxStackSize<native><public>:?int = external {}` | The maximum amount this component can hold. If unset, it holds an unlimited amount. |
| `ChangeStackSizeEvent` | `ChangeStackSizeEvent<native><final><public>:listenable(change_stack_size_result) = external {}` |  |
| `ChangeMaxStackSizeEvent` | `ChangeMaxStackSizeEvent<native><final><public>:listenable(change_max_stack_size_result) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetStackSize](SetStackSize.md) | Sets the stack size of this component. If the provided stack size is invalid, e.g. negative or exceeding MaxStackSize, s |
| [SetMaxStackSize](SetMaxStackSize.md) | Sets the maximum stack size for this component. If NewMaxStackSize is false, stack size is unlimited. If ClampStackSize |
| [Split](Split.md) |  |
| [CanMergeInto](CanMergeInto.md) | Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail. Note that |
| [MergeInto](MergeInto.md) | Attempts to merge this entity into the specified entity. Fails if entities cannot be merged. If TargetAmount is specifie |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |

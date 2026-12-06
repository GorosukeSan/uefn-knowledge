# stackable_component

> Summary: A component that when attached to an entity allows for it to merge or 'stack' with other entities with compatible components.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# A component that when attached to an entity allows for it to merge or 'stack' with other entities with compatible components.
stackable_component<native><public> := class<abstract><final_super>(component):
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `StackSize` `@editable` | `var<private> StackSize<native><public>:int = external {}` | The current amount of this entity held in the stack. |
| `MaxStackSize` `@editable` | `var<private> MaxStackSize<native><public>:?int = external {}` | The maximum amount this component can hold. If unset, it holds an unlimited amount. |
| `ChangeStackSizeEvent` | `ChangeStackSizeEvent<native><final><public>:listenable(change_stack_size_result) = external {}` |  |
| `ChangeMaxStackSizeEvent` | `ChangeMaxStackSizeEvent<native><final><public>:listenable(change_max_stack_size_result) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetStackSize](SetStackSize.md) | Sets the stack size of this component. If the provided stack size is invalid, e.g. negative or exceeding MaxStackSize, s |
| [SetMaxStackSize](SetMaxStackSize.md) | Sets the maximum stack size for this component. If NewMaxStackSize is false, stack size is unlimited. If ClampStackSize |
| [Split](Split.md) |  |
| [CanMergeInto](CanMergeInto.md) | Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail. Note that |
| [MergeInto](MergeInto.md) | Attempts to merge this entity into the specified entity. Fails if entities cannot be merged. If TargetAmount is specifie |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |

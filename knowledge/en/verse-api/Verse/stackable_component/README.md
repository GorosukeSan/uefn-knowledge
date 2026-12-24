# stackable_component

> Summary: A component that when attached to an entity allows for it to merge or 'stack' with other entities with compatible components.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# A component that when attached to an entity allows for it to merge or 'stack' with other entities with compatible components.
stackable_component<native><public> := class<abstract><final_super>(component):
    @editable_number(int) {MinValue := option {1}}
    # The current amount of this entity held in the stack.
    var<private> StackSize<native><public>:int = external {}

    @editable
    # The maximum amount this component can hold. If unset, it holds an unlimited amount.
    var<private> MaxStackSize<native><public>:?int = external {}

    # Sets the stack size of this component. If the provided stack size is invalid, e.g. negative or exceeding MaxStackSize, stack size will not change.
    SetStackSize<final><native><public>(NewStackSize:int)<transacts>:void

    # Sets the maximum stack size for this component. If NewMaxStackSize is false, stack size is unlimited. If ClampStackSize is true, StackSize will be clamped to NewMaxStackSize.
    SetMaxStackSize<final><native><public>(NewMaxStackSize:?int, ?ClampStackSize:logic = external {})<transacts>:void

    Split<native_callable><public>(Amount:int)<transacts><decides>:entity

    # Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail. Note that merging should be checked in both directions!
    CanMergeInto<native_callable><public>(TargetEntity:entity)<decides><reads>:void = external {}

    # Attempts to merge this entity into the specified entity. Fails if entities cannot be merged.
    #  If TargetAmount is specified, only that amount will try to be merged into this entity. By default, the entire stack will try to merge.
    #  If the specified amount is invalid, the merge will fail.
    MergeInto<native_callable><public>(TargetEntity:entity, ?TargetAmount:?int = external {})<transacts><decides>:void = external {}

    ChangeStackSizeEvent<native><final><public>:listenable(change_stack_size_result) = external {}

    ChangeMaxStackSizeEvent<native><final><public>:listenable(change_max_stack_size_result) = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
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

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Increase the stack by 1 (values over the limit are ignored)
AddOne(S:stackable_component)<transacts>:void =
    S.SetStackSize(S.StackSize + 1)

# Output the difference every time the count changes
Watch(S:stackable_component):cancelable =
    S.ChangeStackSizeEvent.Subscribe(OnChange)

OnChange(R:change_stack_size_result):void =
    Print("{R.PreviousStackSize} -> {R.CurrentStackSize}")
```

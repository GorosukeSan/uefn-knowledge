# stackable_component
> Summary: Lets items of the same kind merge into one and be held as a count, such as "30 bullets".
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
This type is the abstract base. What you attach to an item is [basic_stackable_component](../basic_stackable_component/README.md), and you read, raise and split the count with the functions listed here. Derive from this type and write `Split` and `CanMergeInto` only when you want your own merging rules.

Items held one by one, such as weapons, do not need it.

## How to use it
A consumable item: reduce the count first, then produce the effect.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Uses Amount of the item. Fails without reducing anything if there are too few
UseItems(Item:entity, Amount:int)<transacts><decides>:void =
    Amount > 0
    Stack := Item.GetComponent[stackable_component]
    Stack.StackSize >= Amount
    Stack.SetStackSize(Stack.StackSize - Amount)

# The caller produces the effect only when the items were used
DrinkPotion(Item:entity):void =
    if (UseItems[Item, 1]):
        Print("Healed")
        RemoveIfEmpty(Item)
    else:
        Print("Not enough")

# Once used up, take it out of the inventory too
RemoveIfEmpty(Item:entity):void =
    if:
        Stack := Item.GetComponent[stackable_component]
        Stack.StackSize <= 0
        Inventory := Item.GetComponent[item_component].GetParentInventory[]
    then:
        Inventory.RemoveItem(Item)
```

`StackSize` cannot be written from outside, so change it with `SetStackSize`. Given a negative number or one above the maximum, that function **does nothing and reports no error**. That is why the example checks the amount first. You can pass 0, but that only sets the count to 0, so the example also takes the item out with `RemoveItem`.

## Behavior and notes
### The maximum
With `MaxStackSize` set to `false`, any number fits. `basic_stackable_component` defaults to a maximum of 1, so always set it for items that should stack (v44.00).

Lowering the maximum with `SetMaxStackSize` does not reduce the current count: with 8 items, a maximum of 5 still left 8. Add `?ClampStackSize := true` to bring it down to the new maximum (v44.00).

### Merging
`A.MergeInto[B]` puts A into B. What does not fit stays in A: merging 5 from A into a B with room for 1 left 4 in A and 3 in B. When everything fits and A reaches 0, the entity of A leaves the scene (v44.00). If you touch A afterwards, check that it is still there.

The digest says to check merging in both directions, so write both `A.CanMergeInto[B]` and `B.CanMergeInto[A]`. It fails for the item itself and for a target without a `stackable_component`.

### Splitting
`Split[Amount]` returns a new entity with the amount you split off. With `basic_stackable_component` it fails and the count stays the same unless you set the prefab for the split item.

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
| Field | Type | Description |
| --- | --- | --- |
| `StackSize` | `int` | Current count. Read only. Defaults to 1. |
| `MaxStackSize` | `?int` | Maximum count. Unlimited if `false`. |
| `ChangeStackSizeEvent` | `listenable(change_stack_size_result)` | Sent when the count changes, with the old and new count ([change_stack_size_result](../change_stack_size_result/README.md)). |
| `ChangeMaxStackSizeEvent` | `listenable(change_max_stack_size_result)` | Sent when the maximum changes. |

## Functions
| Function | Description |
| --- | --- |
| `SetStackSize` | Changes the count. Does nothing outside the valid range. |
| `SetMaxStackSize` | Changes the maximum. `?ClampStackSize := true` also limits the current count. |
| `CanMergeInto` | Succeeds if this item can merge into the target. |
| `MergeInto` | Merges into the target. `?TargetAmount` sets how many. Fails if it cannot. |
| `Split` | Splits off an amount as a new entity. Fails if it cannot. |
| `OnBeginSimulation`, `OnEndSimulation` | Handle the start and end of the component. The count remains after removal. |

## Related
- [basic_stackable_component](../basic_stackable_component/README.md)
- [Item design (counting items)](../../../uefn/02_SceneGraphDesign/SceneGraphItemPatterns.md)

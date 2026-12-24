# Item operation errors

> Summary: Four error types returned when adding, removing, equipping or unequipping an item is refused. You also use them to refuse with your own rules.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use them to add rules such as "you can carry only three kinds" or "this item cannot be removed during a fight". You do not need to rebuild the standard inventory. Adding one error to the query event is enough to refuse.

There is one type per operation. They are all empty, so make a subclass with fields if you want to carry a reason.

## Types and where they are used
| Type | Returned by | Added in |
| --- | --- | --- |
| `add_item_error` | `AddItem`, `AddItemDistribute`, `CanAddItem`, `CanAddItemDistribute` | `AddError` of [add_item_query_event](../add_item_query_event/README.md) |
| `remove_item_error` | `RemoveItem`, `CanRemoveItem` | `AddError` of [remove_item_query_event](../remove_item_query_event/README.md) |
| `equip_item_error` | `Equip`, `CanEquip` | `AddError` of [equip_item_query_event](../equip_item_query_event/README.md) |
| `unequip_item_error` | `Unequip`, `CanUnequip` | `AddError` of [unequip_item_query_event](../unequip_item_query_event/README.md) |

The functions return errors as an array, because several rules can refuse at the same time.

## How to use it
This example refuses an addition. Attached to the inventory's entity, it receives a query before each addition.

```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Your own error meaning "too much to carry"
too_heavy_error<public> := class<computes>(add_item_error):
    Limit<public>:int

# Attach to the inventory's entity. Refuses additions beyond the number of items it can hold
carry_limit_component<public> := class<final_super>(component):

    @editable
    MaxItems:int = 3

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Query := add_item_query_event[SceneEvent]
            Query.Inventory.GetItems().Length >= MaxItems
        then:
            Query.AddError(too_heavy_error{Limit := MaxItems})
        false
```
(type-checked, v44.10)

On the calling side, `GetError[]` succeeds when the operation was refused.

```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Tries to add an item and prints the number of reasons if refused
TryGive(Bag:inventory_component, Item:entity):void =
    Result := Bag.AddItem(Item)
    if (Errors := Result.GetError[]):
        Print("Refused ({Errors.Length} reasons)")
```
(type-checked, v44.10)

Ask first with `CanAddItem` or another function starting with `Can` to find out whether it would fit without moving anything.

## Behavior and notes
On v44.00, adding an error to the add query made both `AddItem` and `CanAddItem` return an error, and the item was not added.

In that run, a component on the item's own entity did not receive the add query. Put the code that refuses additions on the inventory side.

## Declaration
```verse
add_item_error<native><public> := class<computes>:

remove_item_error<native><public> := class<computes>:

equip_item_error<native><public> := class<computes>:

unequip_item_error<native><public> := class<computes>:
```

## Related
- [inventory_component](../inventory_component/README.md)
- [item_component](../item_component/README.md)

# basic_stackable_component

> Summary: The standard component that lets an item be held as a stack, such as "3 potions".
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Add it to items a player holds many of: potions, ammo, materials. Reading and reducing the count is explained on the base [stackable_component](../stackable_component/README.md).

## How to use it
Decide the starting count and the limit, and add it to the item.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

potion := class<concrete>(held_item_template){}

MakePotions(Count:int):entity =
    Potion := potion{}
    Potion.AddComponents(array:
        basic_stackable_component:
            Entity := Potion
            StackSize := Count
            MaxStackSize := option{10}
    )
    Potion
```

If the stack will be split later, make a prefab with this component in the editor and set `split_prefab_type` to that same prefab.

## Behavior and notes
Without `split_prefab_type`, `Split[2]` fails and the count does not go down. The default `entity` has no stackable component, so always choose a prefab that has one (v44.00).

Passing the whole count to `Split` creates nothing new and returns the same entity. It fails for 0, negative numbers and more than you have (v44.00).

The default limit is 1, so nothing stacks until you set `MaxStackSize`.

`CanMergeInto` fails when the prefab types differ. It succeeds even if the target is full, so check for room separately (v44.00).

## Declaration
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

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `split_prefab_type` | `castable_concrete_subtype(entity)` | The prefab type created by a split. Choose one that has a `stackable_component`. |

## Functions
| Function | Description |
| --- | --- |
| `Split` | Splits off the given amount and returns the new entity. |
| `CanMergeInto` | Succeeds if it can merge with the target. Fails for itself. |

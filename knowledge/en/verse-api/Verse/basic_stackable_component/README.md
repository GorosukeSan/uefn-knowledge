# basic_stackable_component

> Summary: basic_stackable_component
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `split_prefab_type` `@editable` | `split_prefab_type<native><public>:castable_concrete_subtype(entity) = external {}` | The prefab used when this entity merges with another or when it is split into a new instance. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Split](Split.md) |  |
| [CanMergeInto](CanMergeInto.md) | Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail. |

## Specification
- With the default `entity`, the entity created by `split_prefab_type{}` does not get `stackable_component`, so `GetComponent[stackable_component]` inside `Split` fails and everything rolls back. With no prefab set, `Split[2]` fails and `StackSize` stays 5 (UEFN editor record).
- Defaults (both `entity`) can merge, but it fails toward one with a different `split_prefab_type`. The reverse also fails (UEFN editor record: `sameDefault=ok toOtherPrefab=fail otherToA=fail`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Simulation }

potion := class<concrete>(entity){}

# A stack of up to 10 that only combines with the same kind (potion)
MakeStack(E:entity):basic_stackable_component =
    basic_stackable_component{Entity := E, StackSize := 3, MaxStackSize := option{10}, split_prefab_type := potion}
```

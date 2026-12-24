# has_merge_rules

> Summary: An interface for adding your own conditions to merging items.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it for things that must not mix even with the same prefab, such as named swords or tools with different durability. Implement it on a component of the item, and it is asked before a merge.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Merges only items of the same quality
quality_component := class<final_super>(component, has_merge_rules):

    @editable
    Quality:int = 1

    AllowMergeInto<override>(TargetEntity:entity)<decides><reads>:void =
        Other := TargetEntity.GetComponent[quality_component]
        Other.Quality = Quality

    OnMergeInto<override>(TargetEntity:entity, MergeAmount:int)<transacts>:void = {}
```

Put it on the same entity as [basic_stackable_component](../basic_stackable_component/README.md). When `AllowMergeInto` failed, `CanMergeInto` failed too. After a merge, `OnMergeInto` receives the amount that moved (v44.00).

`AllowMergeInto` is also called when something only checks, so put changes of state in `OnMergeInto`.

## Declaration
```verse
# Merge Rules Interface. Implemented by components that want to participate in entity mergeability checks.
has_merge_rules<public> := interface<unique>:
    AllowMergeInto<public>(TargetEntity:entity)<decides><reads>:void = external {}

    OnMergeInto<public>(TargetEntity:entity, MergeAmount:int)<transacts>:void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `AllowMergeInto` | Succeed to allow the merge. |
| `OnMergeInto` | Called on a merge with the amount moved. |

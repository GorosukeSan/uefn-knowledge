# item_owner_pose_modifier_component

> Summary: The base type of the components that change how the owner holds an item.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
You can neither add nor subclass this type. The one to use is Fortnite's [fort_item_owner_pose_modifier_component](../../Fortnite/fort_item_owner_pose_modifier_component/README.md), where you choose the pose, such as a torch, a flashlight or a map.

## Declaration
```verse
# Item component setting owner pose data for this item.
item_owner_pose_modifier_component<native><public> := class<final_super><epic_internal>(component):
```

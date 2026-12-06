# fort_item_owner_pose_modifier_component

> Summary: fort_item_owner_pose_modifier_component
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
fort_item_owner_pose_modifier_component<native><public> := class<final><epic_internal>(item_owner_pose_modifier_component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EquippedPose` `@editable` | `var<private> EquippedPose<native><public>:?fort_character_pose_modifier = external {}` | Animation layer to apply when this item is equipped. This can be unset if the item doesn't need custom animation logic for its owner. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnAddedToScene](OnAddedToScene.md) |  |
| [OnRemovingFromScene](OnRemovingFromScene.md) |  |
| [SetEquippedPose](SetEquippedPose.md) |  |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.

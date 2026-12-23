# fort_item_owner_pose_modifier_component

> Summary: fort_item_owner_pose_modifier_component
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
fort_item_owner_pose_modifier_component<native><public> := class<final><epic_internal>(item_owner_pose_modifier_component):
    OnAddedToScene<native><override>():void

    OnRemovingFromScene<native><override>():void

    @editable
    # Animation layer to apply when this item is equipped. This can be unset if the item doesn't need custom animation logic for its owner.
    var<private> EquippedPose<native><public>:?fort_character_pose_modifier = external {}

    SetEquippedPose<native><public>(InPose:?fort_character_pose_modifier):void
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
- According to the official docs, attaching it to anything other than `held_item_template` is a validation error (the message is "This can only be used on the held_item_template"). The same applies to entities that are not weapon templates and weapon templates other than `held_item_template`. Only `held_item_template` already has it, and only that is supported (not tested in the editor).
- Because of `epic_internal`, user code cannot inherit from or create it.

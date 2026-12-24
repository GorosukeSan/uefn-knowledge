# fort_character_pose_modifier

> Summary: The type for choosing how a character holds a custom item. Five stances are ready to use, such as raising a torch or holding a map.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## How to use it
Add [fort_item_owner_pose_modifier_component](../fort_item_owner_pose_modifier_component/README.md) to the item's prefab and pick a stance in `EquippedPose`. The owner takes that stance while the item is equipped.

Use `SetEquippedPose` to change it later. This switches to the flashlight stance.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Itemization }
using { /Verse.org/SceneGraph }

HoldLikeFlashlight(Item:entity):void =
    if (PoseModifier := Item.GetComponent[fort_item_owner_pose_modifier_component]):
        PoseModifier.SetEquippedPose(option{fort_character_pose_modifier_flashlight{}})
```

Pass `false` to remove the stance.

## Behavior and notes
You cannot write a stance class of your own. Choose from these five.

## Declaration
```verse
# Owner poses let an item affect their owner's default animation stance.
# For example, to make a character hold an item like a torch, or a 2-handed weapon.
fort_character_pose_modifier<native><public> := class<abstract><epic_internal>:
```

## Values
| Value | Meaning |
| --- | --- |
| `fort_character_pose_modifier_fire_torch` | Torch |
| `fort_character_pose_modifier_flashlight` | Flashlight |
| `fort_character_pose_modifier_map` | Map |
| `fort_character_pose_modifier_consumable_small` | Small consumable |
| `fort_character_pose_modifier_consumable_large` | Large consumable |

## Related
- [Make a pitch-dark scene lit only by a flickering flashlight](../../../uefn/03_UI_Presentation/DarknessAndFlashlight.md)

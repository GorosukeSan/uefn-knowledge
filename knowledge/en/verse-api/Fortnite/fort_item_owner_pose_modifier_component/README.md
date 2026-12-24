# fort_item_owner_pose_modifier_component
> Summary: Changes how a character holds an equipped item, such as raising a torch or spreading a map with both hands.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## When to use it
Use it when your own held item looks wrong because the character stands as if holding a gun. `held_item_template` already has it, so get it with `GetComponent` and change the pose. You cannot create and attach one yourself (`<epic_internal>`).

According to the official documentation it only works on `held_item_template`. On other weapon templates, validation reports an error.

## How to use it
(type-checked, v44.10)
```verse
using { /Fortnite.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Attach this to an item made from held_item_template. It is held like a map
map_pose_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Pose := Entity.GetComponent[fort_item_owner_pose_modifier_component]):
            Pose.SetEquippedPose(option{fort_character_pose_modifier_map{}})
```

There are five poses.

| Value | Fits |
| --- | --- |
| `fort_character_pose_modifier_fire_torch` | A torch. The pose you get by default |
| `fort_character_pose_modifier_flashlight` | A flashlight |
| `fort_character_pose_modifier_map` | A map |
| `fort_character_pose_modifier_consumable_small` | Small drinks and food |
| `fort_character_pose_modifier_consumable_large` | Large drinks and food |

You can also change it while the item is equipped. `false` clears the pose. The value survives being set before the item enters the scene and after it leaves (v44.00).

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
| Field | Type | Description |
| --- | --- | --- |
| `EquippedPose` | `?fort_character_pose_modifier` | Pose while equipped. `false` means none. |

## Functions
| Function | Description |
| --- | --- |
| `SetEquippedPose` | Changes the pose. `false` clears it. |
| `OnAddedToScene`, `OnRemovingFromScene` | Handle entering and leaving the scene. |

## Related
- [Item design](../../../uefn/02_SceneGraphDesign/SceneGraphItemPatterns.md)

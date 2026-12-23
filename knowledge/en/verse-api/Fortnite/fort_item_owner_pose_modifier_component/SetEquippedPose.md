# fort_item_owner_pose_modifier_component.SetEquippedPose

> Summary: fort_item_owner_pose_modifier_component.SetEquippedPose
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
SetEquippedPose<native><public>(InPose:?fort_character_pose_modifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `pose modifier of held_item_template: read back the default EquippedPose → torch → flashlight → false` → `default=torch torch=torch flashlight=flashlight none=none`
- Partially verified (v44.00, in the editor): `SetEquippedPose(map → consumable_large) on an equipped held item and read back` → `equipped map=map large=large`

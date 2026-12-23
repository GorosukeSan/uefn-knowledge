# fort_item_owner_pose_modifier_component.OnRemovingFromScene

> Summary: fort_item_owner_pose_modifier_component.OnRemovingFromScene
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
OnRemovingFromScene<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Whether weapon and held_item templates have fort_item_owner_pose_modifier_component → SetEquippedPose → put in the scene and remove` → `[none][none][none][pose 1->1 inScene=1 removed=0]`

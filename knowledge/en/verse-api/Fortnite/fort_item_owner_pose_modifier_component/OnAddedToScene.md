# fort_item_owner_pose_modifier_component.OnAddedToScene

> Summary: fort_item_owner_pose_modifier_component.OnAddedToScene
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
OnAddedToScene<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetEquippedPose(map) before entering the scene → put in the scene → remove (is the value lost on OnAddedToScene / OnRemovingFromScene?)` → `beforeScene set map → afterAdd=map afterRemove=map`

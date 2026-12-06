# has_merge_rules.OnMergeInto

> Summary: has_merge_rules.OnMergeInto
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnMergeInto<public>(TargetEntity:entity, MergeAmount:int)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Attach has_merge_rules to own side and MergeInto → amount of OnMergeInto` → `ok OnMergeInto amount=2`

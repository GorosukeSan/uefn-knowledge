# has_merge_rules.AllowMergeInto

> Summary: has_merge_rules.AllowMergeInto
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
AllowMergeInto<public>(TargetEntity:entity)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Attach has_merge_rules (Allow=true / false) on its own side and CanMergeInto` → `allow=ok deny=fail`

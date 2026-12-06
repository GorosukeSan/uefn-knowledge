# has_objective_contributors.RemoveContributor

> Summary: Records that `Agent` no longer contributes.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Records that `Agent` no longer contributes.
RemoveContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveContributor on empty → Add twice and Remove once` → `removeWhileEmpty=0 add2remove1=1`

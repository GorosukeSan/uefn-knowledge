# has_objective_contributors.AddContributor

> Summary: Records `Agent` as a contributor.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Records `Agent` as a contributor.
AddContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddContributor twice with the same player → Contributors.Length` → `after1=1 after2=2`

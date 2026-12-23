# classifiable_subset.CovarianceConstraint

> Summary: Temporary function for constraining variance correctly.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
# Temporary function for constraining variance correctly.
CovarianceConstraint<protected>():?element_type = external {}
```

## Properties (from the declaration)
- `<protected>`: can be called only from inside a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Not tested in the editor (v44.00): an internal function of `<protected>`.

## Notes
- `<protected>`. A temporary function for internal use; normally not used.

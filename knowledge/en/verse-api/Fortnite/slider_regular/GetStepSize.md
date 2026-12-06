# slider_regular.GetStepSize

> Summary: Gets the amount to adjust the value by.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Gets the amount to adjust the value by.
GetStepSize<native><public>():float
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `DefaultStepSize := 0.25` → `step=0.250000`

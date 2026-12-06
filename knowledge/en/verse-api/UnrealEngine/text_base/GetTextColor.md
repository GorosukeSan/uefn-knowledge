# text_base.GetTextColor

> Summary: Gets the color of the displayed text.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the color of the displayed text.
GetTextColor<native><public>():color
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTextColor with the default / DefaultTextColor := Green` → `default=(R=0.000000,G=0.000000,B=0.000000) defaultGreen=(R=0.082672,G=0.175590,B=0.024076)`

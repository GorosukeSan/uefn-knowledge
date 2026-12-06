# color_block.GetColor

> Summary: Gets the widget's color.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the widget's color.
GetColor<native><public>():color
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetColor with the default / DefaultColor := Red` → `default=(R=1.000018,G=0.999926,B=0.999927) defaultRed=(R=0.439638,G=0.089699,B=0.017510)`

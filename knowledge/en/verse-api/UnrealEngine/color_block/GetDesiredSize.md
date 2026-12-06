# color_block.GetDesiredSize

> Summary: Gets the size this widget desired to be displayed in.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the size this widget desired to be displayed in.
GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetDesiredSize with the default / DefaultDesiredSize := (5,6)` → `default=(X=32.000000,Y=32.000000) default(5,6)=(X=5.000000,Y=6.000000)`

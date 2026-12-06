# text_block.GetShadowOffset

> Summary: Gets the direction the shadow is cast.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Gets the direction the shadow is cast.
GetShadowOffset<native><public>():?(/UnrealEngine.com/Temporary/UI:)vector2
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `A text_block created with DefaultShadowOffset := (1,1)` → `initField=(X=1.000000,Y=1.000000)`

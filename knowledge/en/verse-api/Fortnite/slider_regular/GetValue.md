# slider_regular.GetValue

> Summary: Gets the value of the slider.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Gets the value of the slider.
GetValue<native><public>():float
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Create with DefaultValue 3 / 0 to 10 / 0.5 and read it (before showing on screen)` → `value=3.000000 min=0.000000 max=10.000000 step=0.500000`

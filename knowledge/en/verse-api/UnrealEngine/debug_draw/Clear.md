# debug_draw.Clear

> Summary: Clears all debug draw from this debug_draw instance.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Clears all debug draw from this debug_draw instance.
Clear<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Draw with Persistent and Clear x2, draw with debug_draw without a Channel and Clear` → `no error`

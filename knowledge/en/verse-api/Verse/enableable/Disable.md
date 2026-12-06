# enableable.Disable

> Summary: Disable this object.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Disable this object.
Disable<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable as an enableable (twice) → IsEnabled and CanInteract` → `afterDisable=off twice=off canInteract=false`

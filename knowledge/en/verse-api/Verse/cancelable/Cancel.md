# cancelable.Cancel

> Summary: Prevents any current or future work from completing.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Prevents any current or future work from completing.
Cancel<native_callable><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Cancel() twice → Signal` → `calls=0 (no error)`

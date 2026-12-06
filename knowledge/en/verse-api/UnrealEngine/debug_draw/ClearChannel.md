# debug_draw.ClearChannel

> Summary: Clears all debug draw for the channel.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Clears all debug draw for the channel.
ClearChannel<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Draw with Persistent, then ClearChannel from another debug_draw on the same channel` → `no error`

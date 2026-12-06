# debug_draw.ShowChannel

> Summary: Show Debug Draw for the channel for all users.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Show Debug Draw for the channel for all users.
ShowChannel<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ShowChannel x2 on a channel that is not hidden, Hide → Show on a different channel` → `no error`

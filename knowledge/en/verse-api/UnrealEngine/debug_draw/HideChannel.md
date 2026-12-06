# debug_draw.HideChannel

> Summary: Hide Debug Draw for the channel for all users.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# Hide Debug Draw for the channel for all users.
HideChannel<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Draw → HideChannel → draw while hidden → ShowChannel` → `no error`

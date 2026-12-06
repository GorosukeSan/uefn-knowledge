# vfx_creator_device.Toggle

> Summary: Toggles between `Begin` and `End`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `Begin` and `End`.
Toggle<public>():void = external {}

# Toggles between `Begin` and `End`.
Toggle<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Toggle() ×2 → Toggle(P) ×2` → `no error`

# vfx_creator_device.Begin

> Summary: Starts playing the effect.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts playing the effect.
Begin<public>():void = external {}

# Starts the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
Begin<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Begin() → End() → Begin(P) → End(P)` → `no error`

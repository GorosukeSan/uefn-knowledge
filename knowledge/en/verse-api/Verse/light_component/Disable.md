# light_component.Disable

> Summary: Disables rendering of this light.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Disables rendering of this light.
Disable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → do the other values stay unchanged, and a second Disable` → `afterDisable=off castShadows=true diffuse=1.000000 afterDisableTwice=off`

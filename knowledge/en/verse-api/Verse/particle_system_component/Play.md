# particle_system_component.Play

> Summary: particle_system_component.Play
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
Play<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsEnabled and AutoPlay after Stop → Play (there is no API that returns whether it is playing)` → `none in level`

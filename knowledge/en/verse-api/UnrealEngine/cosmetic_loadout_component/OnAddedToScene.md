# cosmetic_loadout_component.OnAddedToScene

> Summary: Applies the authored loadout through the same path a runtime change takes.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Characters/Cosmetics`

## Declaration
```verse
# Applies the authored loadout through the same path a runtime change takes.
OnAddedToScene<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetCosmetic on the CosmeticLoadoutComponent of fort_player_character{} → put in the scene → switch to another cosmetic` → `default=0 set=1 inScene=1 cosmeticComponents=1 | replace -> other count=1 cosmeticComponents=1`

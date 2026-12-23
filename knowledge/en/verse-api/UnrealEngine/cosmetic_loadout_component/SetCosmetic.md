# cosmetic_loadout_component.SetCosmetic

> Summary: Put NewCosmetic in Category, replacing whatever occupied it.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Characters/Cosmetics`

## Declaration
```verse
# Put NewCosmetic in Category, replacing whatever occupied it.
SetCosmetic<final><native><public>(Category:cosmetic_category, NewCosmetic:castable_concrete_subtype(cosmetic)):void
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetCosmetic on the CosmeticLoadoutComponent of fort_player_character{} → put in the scene → switch to another cosmetic` → `default=0 set=1 inScene=1 cosmeticComponents=1 | replace -> other count=1 cosmeticComponents=1`

## Example
```verse
using { /UnrealEngine.com/Characters/Cosmetics }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Equip(Loadout:cosmetic_loadout_component, Category:cosmetic_category, Kind:castable_concrete_subtype(cosmetic)):void =
    Loadout.SetCosmetic(Category, Kind)
```

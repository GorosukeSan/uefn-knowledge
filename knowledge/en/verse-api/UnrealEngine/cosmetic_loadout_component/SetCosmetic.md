# cosmetic_loadout_component.SetCosmetic

> Summary: Put NewCosmetic in Category, replacing whatever occupied it.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Characters/Cosmetics`

## Declaration
```verse
# Put NewCosmetic in Category, replacing whatever occupied it.
SetCosmetic<final><native><public>(Category:cosmetic_category, NewCosmetic:castable_concrete_subtype(cosmetic)):void
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
(Unverified)

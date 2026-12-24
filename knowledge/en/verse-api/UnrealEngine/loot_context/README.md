# loot_context

> Summary: Passed to a draw: who it is for, and which chest it comes from.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
You read it in your own [loot_weight_calculator](../loot_weight_calculator/README.md) or [loot_roll_calculator](../loot_roll_calculator/README.md) to change odds or counts by who opened the chest.

When you use a pool directly, create one yourself, as in `Pool.SelectLoot[loot_context{Instigator := option{Player}}]`. `Owner` was filled in when drawing through [basic_lootable_component](../basic_lootable_component/README.md); with a direct call it stayed whatever you passed (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Data passed to a `loot_pool` when loot is requested.
loot_context<public> := class:
    # The entity that loot is being selected for.
    Instigator<public>:?entity = external {}

    # The `lootable_component` that initiated this call to `SelectLoot`.
    Owner<public>:?lootable_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Instigator` | `?entity` | The entity the loot is for, or `false`. |
| `Owner` | `?lootable_component` | The chest component that started the draw, or `false` for a direct call. |

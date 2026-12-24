# healing_tag

> Summary: A tag that marks a health change as healing.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
Subclass it to tell sources of healing apart, such as potions, spells and regeneration. "Potions do not work while cursed" can be made with a [health_adjustment_modifier](../health_adjustment_modifier/README.md) that turns only the potion tag into 0.

Checking `Categories` of a result with `healing_tag[Category]` lets you total only the healing in a mixed log. It is used the same way as [damage_tag](../damage_tag/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Categorizes an adjustment or result entry as healing.
healing_tag<native><public> := class(health_adjustment_tag):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

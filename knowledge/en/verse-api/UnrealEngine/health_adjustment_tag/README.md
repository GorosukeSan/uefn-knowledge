# health_adjustment_tag
> Summary: The base type of tags that classify health changes. `damage_tag` and `healing_tag` belong to it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
They appear in `Categories` of a [result](../health_adjustment_result_entry/README.md) and tell damage from healing.

You cannot derive from this type (`<epic_internal>`). For your own kinds such as "fire" or "poison", derive from [tag](../../Verse/tag/README.md), or from [damage_tag](../damage_tag/README.md) or [healing_tag](../healing_tag/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Base tag type categorizing health adjustments.
health_adjustment_tag<native><public> := class<epic_internal>(tag):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

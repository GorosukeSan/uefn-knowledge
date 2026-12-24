# fort_target_query_affiliation

> Summary: Chooses friends, neutrals or enemies as targets of an ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Goes into `Targets` of the [reticle](../fort_reticle_ability_target_query/README.md) and [wedge](../fort_wedge_ability_target_query/README.md) queries. Use `Friendly` for healing and `Hostile` for attacks. It is an array, so you can list more than one.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_target_query_affiliation<native><public> := enum<open>:
    Friendly
    Neutral
    Hostile
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

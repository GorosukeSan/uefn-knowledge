# fort_reticle_ability_target_query

> Summary: Targets whoever is under the reticle.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Set it in `TargetQuery` of a [fort_template_ability](../fort_template_ability/README.md). It suits abilities like healing the one person you aim at or burning the enemy you point to. To catch several at once, use the [wedge](../fort_wedge_ability_target_query/README.md).

```verse
set Ability.TargetQuery = option:
    fort_reticle_ability_target_query:
        Targets := array{fort_target_query_affiliation.Hostile}
        Range := 2000.0
```

If you already know the target, you need no query. Put it straight into `Targets` of the `ability_context`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_reticle_ability_target_query<native><public> := class<concrete>(ability_target_query):
    @editable {}
    Targets<native><public>:[]fort_target_query_affiliation = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    Range<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Targets` | `[]fort_target_query_affiliation` | Who may be targeted ([fort_target_query_affiliation](../fort_target_query_affiliation/README.md)). |
| `Range` | `float` | How far it reaches, in cm. |

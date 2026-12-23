# fort_template_ability_effect

> Summary: Prefab to provide a central location for handling desired ability and gameplay logic.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# Prefab to provide a central location for handling desired ability and gameplay logic.
fort_template_ability_effect<native><public> := class<concrete>(ability_effect):
    AbilityComponent<override>:ability_effect_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AbilityComponent` | `AbilityComponent<override>:ability_effect_component = external {}` |  |

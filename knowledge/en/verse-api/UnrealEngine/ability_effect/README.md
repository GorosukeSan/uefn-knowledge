# ability_effect

> Summary: Prefab to provide a central location for handling desired ability and gameplay logic.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Prefab to provide a central location for handling desired ability and gameplay logic.
ability_effect<native><public> := class<concrete>(entity):
```

- `@available {MinUploadedAtFNVersion := 4130}` (usable in projects uploaded with v41.30 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AbilityComponent` | `AbilityComponent<native><public>:ability_effect_component = external {}` |  |

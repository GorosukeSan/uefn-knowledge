# fort_cosmetic_prefab

> Summary: The entity prefab for a Fortnite cosmetic: a cosmetic_prefab whose cosmetic component is a fort_cosmetic_component.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# The entity prefab for a Fortnite cosmetic: a cosmetic_prefab whose cosmetic component is a fort_cosmetic_component.
fort_cosmetic_prefab<native><public> := class<concrete><epic_internal>((/UnrealEngine.com:)Characters.Cosmetics.cosmetic_prefab):
    CosmeticComponent<override>:fort_cosmetic_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CosmeticComponent` | `CosmeticComponent<override>:fort_cosmetic_component = external {}` |  |

## Behavior in the editor
(Unverified)

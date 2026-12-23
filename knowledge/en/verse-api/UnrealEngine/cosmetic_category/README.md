# cosmetic_category

> Summary: A slot in a cosmetic loadout. Categories are unique, named, module-level instances compared by identity.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Characters/Cosmetics`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A slot in a cosmetic loadout. Categories are unique, named, module-level instances compared by identity.
cosmetic_category<native><public> := class<unique><final><allocates>:
    # The display name of this category.
    Name<public>:message

    # The full description of this category.
    Description<public>:message
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Name` | `Name<public>:message` | The display name of this category. |
| `Description` | `Description<public>:message` | The full description of this category. |

## Behavior in the editor
(Unverified)

# cosmetic_style

> Summary: A style a cosmetic can be presented in, such as Fortnite or LEGO. Styles are unique, named, module-level instances compared by identity.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Characters/Cosmetics`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# A style a cosmetic can be presented in, such as Fortnite or LEGO. Styles are unique, named, module-level instances compared by identity.
cosmetic_style<native><public> := class<unique><final><allocates><epic_internal>:
    # The display name of this style.
    Name<public>:message

    # The full description of this style.
    Description<public>:message
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Name` | `Name<public>:message` | The display name of this style. |
| `Description` | `Description<public>:message` | The full description of this style. |

## Behavior in the editor
(Unverified)

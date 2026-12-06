# ability_context

> Summary: Data passed on activation of an ability. Holds who fired, who helped, and what got hit. Subclass to provide specific context for custom ability effects
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Data passed on activation of an ability. Holds who fired, who helped, and what got hit.
# Subclass to provide specific context for custom ability effects
ability_context<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4130}` (usable in projects uploaded with v41.30 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Instigator` | `var Instigator<native><public>:?entity = external {}` |  |
| `Participants` | `var Participants<native><public>:[]entity = external {}` |  |
| `Targets` | `var Targets<native><public>:[]entity = external {}` |  |

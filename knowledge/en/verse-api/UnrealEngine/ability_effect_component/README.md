# ability_effect_component

> Summary: Guaranteed Ability component on Ability prefab entities. Handles Ability lifecycle.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Guaranteed Ability component on Ability prefab entities. Handles Ability lifecycle.
ability_effect_component<native><public> := class<final_super>(component):
```

- `@available {MinUploadedAtFNVersion := 4130}` (usable in projects uploaded with v41.30 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Context` | `var<protected> Context<native><public>:?ability_context = external {}` |  |
| `Ability` | `var<protected> Ability<native><public>:?ability(ability_context, ability_effect) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBeginUse](OnBeginUse.md) |  |
| [OnEndUse](OnEndUse.md) |  |
| [EndUse](EndUse.md) |  |
| [Cancel](Cancel.md) |  |
| [CanCancel](CanCancel.md) |  |

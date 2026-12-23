# ability_effect

> Summary: Prefab to provide a central location for handling desired ability and gameplay logic.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Prefab to provide a central location for handling desired ability and gameplay logic.
ability_effect<native><public> := class<concrete>(entity):
    AbilityComponent<native><public>:ability_effect_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}` (usable in projects uploaded with v41.30 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AbilityComponent` | `AbilityComponent<native><public>:ability_effect_component = external {}` |  |

## Behavior in the editor
- Verified (v44.00, in the editor; 2 ways, GetComponent and the call order): to run a custom `ability_effect_component` on the effect's entity (`ability_effect`), `RemoveFromEntity()` the default `AbilityComponent` and then `AddComponents` the custom one. Then they are called in this order: `OnBeginUse` on `Use`, and `CanCancel` → `OnEndUse(ability_ended)` on `Cancel[ability_ended{}]`.
- Partially verified (v44.00, in the editor): doing `AddComponents` without removing the default component does not attach it (`GetComponent[your own type]` fails and the component count stays 1). Writing `ability_effect{AbilityComponent := your own}` makes the field your own one, but it is not attached to the entity (`GetComponent` fails) and `OnBeginUse` is not called.
- Partially verified (v44.00, in the editor): even after removing and re-attaching, the field `AbilityComponent` still points to the removed default component. Get your own one with `GetComponent[your own type]`.

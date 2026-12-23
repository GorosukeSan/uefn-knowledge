# ability_effect_component

> Summary: Guaranteed Ability component on Ability prefab entities. Handles Ability lifecycle.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Guaranteed Ability component on Ability prefab entities. Handles Ability lifecycle.
ability_effect_component<native><public> := class<final_super>(component):
    OnBeginUse<native_callable><protected>()<transacts>:void = external {}

    OnEndUse<native><protected>(Reason:?cancel_reason)<transacts>:void

    EndUse<final><native_callable><protected>(Reason:?cancel_reason)<transacts>:void = external {}

    Cancel<final><public>(Reason:cancel_reason)<transacts><decides>:void = external {}

    CanCancel<native_callable><protected>(Reason:cancel_reason)<transacts><decides>:void = external {}

    var<protected> Context<native><public>:?ability_context = external {}

    var<protected> Ability<native><public>:?ability(ability_context, ability_effect) = external {}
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

## Behavior in the editor
- Verified (v44.00, in the editor; 2 ways, GetComponent and the call order): to run a custom `ability_effect_component` on the effect's entity (`ability_effect`), `RemoveFromEntity()` the default `AbilityComponent` and then `AddComponents` the custom one. Then they are called in this order: `OnBeginUse` on `Use`, and `CanCancel` → `OnEndUse(ability_ended)` on `Cancel[ability_ended{}]`.
- Partially verified (v44.00, in the editor): doing `AddComponents` without removing the default component does not attach it (`GetComponent[your own type]` fails and the component count stays 1). Writing `ability_effect{AbilityComponent := your own}` makes the field your own one, but it is not attached to the entity (`GetComponent` fails) and `OnBeginUse` is not called.
- Partially verified (v44.00, in the editor): even after removing and re-attaching, the field `AbilityComponent` still points to the removed default component. Get your own one with `GetComponent[your own type]`.

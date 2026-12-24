# ability_context
> Summary: The data of one ability use: who used it, who helped and who was hit.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Abilities`

## When to use it
Pass it to `Use` of an [ability](../ability/README.md), and the effect can read it from `ability_effect_component.Context`. The effect does not need to search for the user again.

To pass values special to your ability, such as the aimed position or how long it was charged, add them in a derived class. The receiver casts it to read them.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Abilities }

charge_context := class(ability_context):
    ChargeSeconds:float = 0.0

# Reads the charge time on the effect side. Fails if the ability is not a charged one
GetChargeSeconds(Effect:ability_effect_component)<transacts><decides>:float =
    charge_context[Effect.Context?].ChargeSeconds
```

`Context` stays until the effect ends. For targets that may leave in the meantime, check that the entities in `Targets` are still in the scene right before using them.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Data passed on activation of an ability. Holds who fired, who helped, and what got hit.
# Subclass to provide specific context for custom ability effects
ability_context<native><public> := class<concrete>:
    var Instigator<native><public>:?entity = external {}

    var Participants<native><public>:[]entity = external {}

    var Targets<native><public>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}` (usable in projects uploaded with v41.30 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Instigator` | `?entity` | The entity that used the ability. |
| `Participants` | `[]entity` | Entities that helped. |
| `Targets` | `[]entity` | Entities that receive the effect. |

## Related
- [Building an ability](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)

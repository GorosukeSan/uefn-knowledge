# ability
> Summary: The blueprint of an ability: whether it can be used, what data it passes, and which effect it produces. The effect itself lives in a separate entity.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Abilities`

## When to use it
Use it for things that last for a while and can be cancelled, such as healing over time or running faster. For a single heal on a button press, an ordinary function is enough.

An ability consists of three types.

- `ability`: the conditions for using it and how to build it
- [ability_context](../ability_context/README.md): data of one activation, such as who used it on whom
- [ability_effect](../ability_effect/README.md): the effect entity created for each activation

## How to use it
Write `MakeContext` and `MakeAbility` in a derived class and activate the ability with `Use`.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

aura_ability := class(ability(ability_context, ability_effect)):
    # The prefab class that contains the effect
    EffectPrefab:concrete_subtype(ability_effect)

    CanUse<override>(Parent:entity, InContext:ability_context)<decides><reads>:void =
        ActiveEffects.Length = 0

    MakeContext<override>()<transacts>:ability_context =
        ability_context{}

    MakeAbility<override>()<transacts>:ability_effect =
        EffectPrefab{}

# Attach this to the entity that uses the ability
aura_user_component := class<final_super>(component):
    Aura:aura_ability

    OnSimulate<override>()<suspends>:void =
        loop:
            # Clean up finished effects
            Finished := Aura.EndUseEvent.Await()
            Finished.RemoveFromParent()

    Activate():void =
        NewContext := ability_context:
            Instigator := option{Entity}
            Targets := array{Entity}
        MaybeEffect := Aura.Use(Entity, NewContext)
        if (MaybeEffect?):
            Print("Activated")
        else:
            Print("Not available now")
```

`Aura` has no default, so create the component in code and add it. For `EffectPrefab`, pass the type of a prefab that carries your [effect component](../ability_effect_component/README.md).

```verse
User := aura_user_component{Entity := Body, Aura := aura_ability{EffectPrefab := my_aura_effect}}
Body.AddComponents(array{User})
User.Activate()
```

`Use` puts the effect entity made by `MakeAbility` under its first argument and returns it as an `option`, or `false` if the ability could not be used.

A finished effect entity is not cleaned up for you. Wait for `EndUseEvent` and remove it, as in the example.

## Behavior and notes
### Stop stacking yourself
Without an override, `CanUse` succeeds even while the ability is active, and three calls to `Use` produced three effects (v44.00). To allow only one, override `CanUse` with your condition; the example uses `ActiveEffects.Length = 0`.

With your own effect component in place of the default, `ActiveEffects` was also 1 while running and 0 once it ended (v44.00).

### MakeContext and MakeAbility
Both only build the parts for an activation. Create and return the value, and leave out sounds or counting. To learn that the ability was used, use `BeginUseEvent`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Lives in the scene graph and is the high level description of an ability.
# Knows if an ability can run, cooldowns, distance and targeting requirements etc...
ability<native><public>(context_type:subtype(ability_context), ability_effect_type:subtype(ability_effect)) := class<abstract>(has_icon):
    (/UnrealEngine.com/Abilities/ability:)Abilities_ability_Variance<private>(:context_type, :ability_effect_type, :context_type, :context_type):tuple(ability_effect_type, context_type, ability_effect_type) = external {}

    var (/UnrealEngine.com/Abilities/ability:)Abilities_ability_VarVariance<private>:?tuple(ability_effect_type) = external {}

    Use<native_callable><final><public>(AbilityEffectParent:entity, AbilityContext:context_type):?ability_effect_type = external {}

    CanUse<public>(AbilityEffectParent:entity, AbilityContext:context_type)<decides><reads>:void = external {}

    BeginUseEvent<native><public>:listenable(entity) = external {}

    EndUseEvent<native><public>:listenable(entity) = external {}

    MakeContext<public>()<transacts>:context_type

    MakeAbility<public>()<transacts>:ability_effect_type

    var<private> ActiveEffects<native><public>:[]ability_effect_type = external {}

    var Icon<override>:texture = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}` (usable in projects uploaded with v41.30 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BeginUseEvent` | `listenable(entity)` | Sent with the effect entity when a use begins. |
| `EndUseEvent` | `listenable(entity)` | Sent with the effect entity when a use ends. |
| `ActiveEffects` | `[]ability_effect_type` | Effects that are running now. |
| `Icon` | `texture` | Picture of the ability. |

## Functions
| Function | Description |
| --- | --- |
| `Use` | Uses the ability and returns the effect as an `option`. |
| `CanUse` | Succeeds if the ability can be used. Override it with your conditions. |
| `MakeContext` | Creates the data of an activation. Write it in the derived class. |
| `MakeAbility` | Creates the effect entity. Write it in the derived class. |
| `Abilities_ability_Variance` | Internal to the engine. Cannot be called. |

## Related
- [Building an ability, including cancelling](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)
- [ability_effect_component](../ability_effect_component/README.md)

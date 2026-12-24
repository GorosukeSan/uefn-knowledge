# ability_effect
> Summary: The effect entity created each time an ability is used. Calling `Use` of an [ability](../ability/README.md) places it under the user or another parent.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Abilities`

## When to use it
Put visuals and sounds that exist only during the effect under it, and removing this one entity cleans up everything. The logic of the effect goes into its [ability_effect_component](../ability_effect_component/README.md).

## Replacing the component with your own
The entity starts with a default `ability_effect_component`. Adding your own with `AddComponents` on top of it had no effect and its functions were never called. Constructing it with `AbilityComponent := Mine` gave the same result (v44.00).

Remove the default one first.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

shield_effect_component := class<final_super>(ability_effect_component):
    OnBeginUse<override>()<transacts>:void =
        Print("The effect began")

MakeShieldEffect():ability_effect =
    Effect := ability_effect{}
    Effect.AbilityComponent.RemoveFromEntity()
    Effect.AddComponents(array{shield_effect_component{Entity := Effect}})
    Effect

shield_ability := class(ability(ability_context, ability_effect)):
    var NextEffect:?ability_effect = false

    # Call this every time before Use
    Prepare():void =
        Shield := MakeShieldEffect()
        set NextEffect = option{Shield}

    MakeContext<override>()<transacts>:ability_context =
        ability_context{}

    MakeAbility<override>()<transacts>:ability_effect =
        if (Prepared := NextEffect?):
            Prepared
        else:
            ability_effect{}
```

`MakeAbility` is `<transacts>`, so it cannot call `RemoveFromEntity`. Prepare the effect beforehand, as in the example, and only return it from `MakeAbility`.

After replacing it, `AbilityComponent` still points to the removed one. Get your own with `GetComponent[your_type]` (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4130}
# Prefab to provide a central location for handling desired ability and gameplay logic.
ability_effect<native><public> := class<concrete>(entity):
    AbilityComponent<native><public>:ability_effect_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}` (usable in projects uploaded with v41.30 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AbilityComponent` | `ability_effect_component` | The effect component it starts with. |

## Related
- [Building an ability](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)

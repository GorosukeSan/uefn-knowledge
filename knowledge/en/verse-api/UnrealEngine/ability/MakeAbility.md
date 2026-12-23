# ability.MakeAbility

> Summary: ability.MakeAbility
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
MakeAbility<public>()<transacts>:ability_effect_type
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Call the derived class's MakeAbility directly` → `direct: comps=1 hasEffectComp=yes madeEffects=1`

## Example
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

dash_context := class(ability_context){}
dash_effect := class(ability_effect){}

NewEffect(Dash:ability(dash_context, dash_effect))<transacts>:dash_effect =
    Dash.MakeAbility()
```

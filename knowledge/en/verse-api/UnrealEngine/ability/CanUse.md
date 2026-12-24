# ability.CanUse

> Summary: ability.CanUse
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
CanUse<public>(AbilityEffectParent:entity, AbilityContext:context_type)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `CanUse before use / while in use` → `fresh=ok whileActive=ok active=1`
- v44.00: `Another state: CanUse after stacking Use 3 times to increase ActiveEffects (same parent and a different parent)` → `fresh=ok | Use x3: first=some second=some third=some active=3 canUse same parent=ok other parent=ok`
- v44.00: `Round trip: CanUse after RemoveFromParent of the effect entity brings ActiveEffects back to 0, and Use again` → `while active=1 | effect entity removed: active=1 canUse=ok | Use again=some active=1`

## Notes
- CanUse succeeds even during Use (when ActiveEffects is 1).

## Example
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

dash_context := class(ability_context){}
dash_effect := class(ability_effect){}

CanDash(Dash:ability(dash_context, dash_effect), Owner:entity, Context:dash_context)<reads>:logic =
    # Check beforehand whether it can be used
    if (Dash.CanUse[Owner, Context]):
        true
    else:
        false
```

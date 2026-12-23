# ability.CanUse

> Summary: ability.CanUse
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
CanUse<public>(AbilityEffectParent:entity, AbilityContext:context_type)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanUse before use / while in use` → `fresh=ok whileActive=ok active=1`
- Partially verified (v44.00, in the editor): `Another state: CanUse after stacking Use 3 times to increase ActiveEffects (same parent and a different parent)` → `fresh=ok | Use x3: first=some second=some third=some active=3 canUse same parent=ok other parent=ok`
- Partially verified (v44.00, in the editor): `Round trip: CanUse after RemoveFromParent of the effect entity brings ActiveEffects back to 0, and Use again` → `while active=1 | effect entity removed: active=1 canUse=ok | Use again=some active=1`

## Notes
- CanUse succeeds even during Use (when ActiveEffects is 1).

## Example
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

dash_context := class(ability_context){}
dash_effect := class(ability_effect){}

CanDash(Dash:ability(dash_context, dash_effect), User:entity, Context:dash_context)<reads>:logic =
    # 使える状態か事前に確かめる
    if (Dash.CanUse[User, Context]):
        true
    else:
        false
```

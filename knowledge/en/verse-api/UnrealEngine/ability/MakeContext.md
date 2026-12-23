# ability.MakeContext

> Summary: ability.MakeContext
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
MakeContext<public>()<transacts>:context_type
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Call the derived class's MakeContext directly` → `direct: instigator=none participants=0 targets=0 madeContexts=1`

## Example
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

dash_context := class(ability_context){}
dash_effect := class(ability_effect){}

NewContext(Dash:ability(dash_context, dash_effect))<transacts>:dash_context =
    Dash.MakeContext()
```

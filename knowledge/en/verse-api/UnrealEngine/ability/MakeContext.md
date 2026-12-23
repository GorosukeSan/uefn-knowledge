# ability.MakeContext

> Summary: ability.MakeContext
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Abilities`

## Declaration
```verse
MakeContext<public>()<transacts>:context_type
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Call the derived class's MakeContext directly` → `direct: instigator=none participants=0 targets=0 madeContexts=1`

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

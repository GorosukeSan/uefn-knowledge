# npc_behavior.OnEnd

> Summary: This function is called when the NPC is removed from the simulation.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# This function is called when the NPC is removed from the simulation.
OnEnd<native_callable><public>():void = external {}
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Specification (declarations)
- The digest description says it is called when the NPC is removed from the simulation. Its relation to work started with `OnBegin` is inferred from the digest description and not verified in the editor.<!-- extra -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation/Tags }
using { /UnrealEngine.com/Temporary/Diagnostics }

onend_behavior := class(npc_behavior):
    OnEnd<override>():void =
        Print("NPC がシミュレーションから外れた")
```

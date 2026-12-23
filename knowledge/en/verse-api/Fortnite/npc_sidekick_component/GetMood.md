# npc_sidekick_component.GetMood

> Summary: Get the Sidekick's current mood.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Get the Sidekick's current mood.
GetMood<override><native>()<reads>:sidekick_mood
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

getmood_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Sidekick := Entity.GetComponent[npc_sidekick_component]):
            case (Sidekick.GetMood()):
                sidekick_mood.Combat => Print("戦闘中")
                _ => Print("戦闘中ではない")
```

# sidekick_component.PlayReaction

> Summary: Request to play a given reaction on the Sidekick. This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this. This will fail if the Sidekick cannot play the given reaction.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Request to play a given reaction on the Sidekick.
# This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
# This will fail if the Sidekick cannot play the given reaction.
PlayReaction<public>(Reaction:sidekick_reaction)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

playreaction_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Sidekick := Entity.GetComponent[sidekick_component]):
            if (Sidekick.PlayReaction[sidekick_reaction.Dance]):
                Print("ダンスのリアクションを要求した")
```

# equipped_sidekick_component.PlayReaction

> Summary: Request to play a given reaction on the sidekick. This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this. This will fail if the Sidekick cannot play the given reaction.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Request to play a given reaction on the sidekick.
# This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
# This will fail if the Sidekick cannot play the given reaction.
PlayReaction<override><native>(Reaction:sidekick_reaction)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Notes
- It is not guaranteed to play immediately. Monitor it with `StartPlayReactionEvent`

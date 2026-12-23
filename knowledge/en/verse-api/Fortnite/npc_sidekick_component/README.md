# npc_sidekick_component

> Summary: Component to manage functionality specifically for an NPC Sidekick.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Component to manage functionality specifically for an NPC Sidekick.
npc_sidekick_component<native><public> := class<final_super><epic_internal>(sidekick_component):
    # By default, Sidekicks will change their mood depending on actions in the game.
    # This value will lock the Sidekick into the mood passed in, overriding the automatic mood system.
    var MoodOverride<override>:?sidekick_mood = external {}

    # Get the Sidekick's current mood.
    GetMood<override><native>()<reads>:sidekick_mood

    # Signaled whenever the Sidekick's mood changes, either via the underlying mood system, or an override is applied. Returns the previous and new mood.
    ChangeMoodEvent<override><native>:listenable(tuple(sidekick_mood, sidekick_mood)) = external {}

    # Request to play a given reaction on the Sidekick.
    # This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
    # This will fail if the Sidekick cannot play the given reaction.
    PlayReaction<override><native>(Reaction:sidekick_reaction)<transacts><decides>:void

    # Signaled when the Sidekick starts to play a reaction, returns the reaction that started playing.
    StartPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}

    # Signaled when the Sidekick ends playing a reaction, returns the reaction that played.
    StopPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}

    # Apply the look and customizations of agent's currently equipped Sidekick to this Sidekick NPC.
    # This will fail if the NPC does not use the FortniteSidekick cosmetic look or if the given agent does not have a Sidekick equipped in their locker.
    ApplyEquippedSidekickCosmetic<native><public>(Agent:agent)<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MoodOverride` | `var MoodOverride<override>:?sidekick_mood = external {}` | By default, Sidekicks will change their mood depending on actions in the game. This value will lock the Sidekick into the mood passed in, overriding the automat |
| `ChangeMoodEvent` | `ChangeMoodEvent<override><native>:listenable(tuple(sidekick_mood, sidekick_mood)) = external {}` | Signaled whenever the Sidekick's mood changes, either via the underlying mood system, or an override is applied. Returns the previous and new mood. |
| `StartPlayReactionEvent` | `StartPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}` | Signaled when the Sidekick starts to play a reaction, returns the reaction that started playing. |
| `StopPlayReactionEvent` | `StopPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}` | Signaled when the Sidekick ends playing a reaction, returns the reaction that played. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetMood](GetMood.md) | Get the Sidekick's current mood. |
| [PlayReaction](PlayReaction.md) | Request to play a given reaction on the Sidekick. This reaction is not guaranteed to play immediately; instead, the Star |
| [ApplyEquippedSidekickCosmetic](ApplyEquippedSidekickCosmetic.md) | Apply the look and customizations of agent's currently equipped Sidekick to this Sidekick NPC. This will fail if the NPC |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.

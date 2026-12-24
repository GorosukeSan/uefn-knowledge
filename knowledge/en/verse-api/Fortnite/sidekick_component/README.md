# sidekick_component

> Summary: Component to manage functionality shared by all Sidekick types.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Component to manage functionality shared by all Sidekick types.
sidekick_component<native><public> := class<abstract><final_super><epic_internal>(component):
    # By default, Sidekicks will change their mood depending on actions in the game.
    # This value will lock the Sidekick into the mood passed in, overriding the automatic mood system.
    var MoodOverride<public>:?sidekick_mood = external {}

    # Get the Sidekick's current mood.
    GetMood<public>()<reads>:sidekick_mood

    # Signaled whenever the Sidekick's mood changes, either via the underlying mood system, or an override is applied. Returns the previous and new mood.
    ChangeMoodEvent<native><public>:listenable(tuple(sidekick_mood, sidekick_mood))

    # Request to play a given reaction on the Sidekick.
    # This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
    # This will fail if the Sidekick cannot play the given reaction.
    PlayReaction<public>(Reaction:sidekick_reaction)<transacts><decides>:void

    # Signaled when the Sidekick starts to play a reaction, returns the reaction that started playing.
    StartPlayReactionEvent<native><public>:listenable(sidekick_reaction)

    # Signaled when the Sidekick ends playing a reaction, returns the reaction that played.
    StopPlayReactionEvent<native><public>:listenable(sidekick_reaction)

    # Enable or disable antics (idle personality animations) on the Sidekick. Enabled by default.
    var IdleAnticsEnabled<public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MoodOverride` | `var MoodOverride<public>:?sidekick_mood = external {}` | By default, Sidekicks will change their mood depending on actions in the game. This value will lock the Sidekick into the mood passed in, overriding the automat |
| `ChangeMoodEvent` | `ChangeMoodEvent<native><public>:listenable(tuple(sidekick_mood, sidekick_mood))` | Signaled whenever the Sidekick's mood changes, either via the underlying mood system, or an override is applied. Returns the previous and new mood. |
| `StartPlayReactionEvent` | `StartPlayReactionEvent<native><public>:listenable(sidekick_reaction)` | Signaled when the Sidekick starts to play a reaction, returns the reaction that started playing. |
| `StopPlayReactionEvent` | `StopPlayReactionEvent<native><public>:listenable(sidekick_reaction)` | Signaled when the Sidekick ends playing a reaction, returns the reaction that played. |
| `IdleAnticsEnabled` | `var IdleAnticsEnabled<public>:logic = external {}` | Enable or disable antics (idle personality animations) on the Sidekick. Enabled by default. |

## Functions
| Function | Description (digest) |
| --- | --- |
| `GetMood` | Get the Sidekick's current mood. |
| `PlayReaction` | Request to play a given reaction on the Sidekick. This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this. This will fail if the Sidekick cannot play the given reaction. |

## Notes
- Cannot be used from user code because of `<epic_internal>`.

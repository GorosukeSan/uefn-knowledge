# equipped_sidekick_component

> Summary: Controls the Sidekick a player brings along. You can hide it, stop its automatic reactions or turn off its interaction.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## How to use it
This hides the Sidekick for a while, for hide-and-seek or a cutscene, and brings it back afterwards.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }

HideFor(Sidekick:equipped_sidekick_component, Seconds:float)<suspends>:void =
    # If it is already hidden, whoever hid it first brings it back
    if (Sidekick.Show?):
        set Sidekick.Show = false
        defer:
            set Sidekick.Show = true
        Sleep(Seconds)
```

Restoring it in `defer` means it comes back even if the function is cancelled halfway.

## Behavior and notes
- `AutomaticReactionsEnabled` lets it react to what the player does. Set it to `false` when you use `PlayReaction[]` yourself, so its own reactions do not mix with yours.
- `DefaultInteractionEnabled` is the built-in response when a player interacts with the Sidekick. Set it to `false` if buttons or chests stand close by, so players do not trigger the wrong one.
- Fixing the mood works as on [sidekick_component](../sidekick_component/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Component to manage functionality specifically for an agent's equipped Sidekick.
equipped_sidekick_component<native><public> := class<final_super><epic_internal>(sidekick_component, showable):
    # By default, Sidekicks will change their mood depending on actions in the game.
    # This value will lock the Sidekick into the mood passed in, overriding the automatic mood system.
    var MoodOverride<override>:?sidekick_mood = external {}

    # Get the Sidekick's current mood.
    GetMood<override><native>()<reads>:sidekick_mood

    # Signaled whenever the Sidekick's mood changes, either via the underlying mood system, or an override is applied. Returns (Previous Mood, New Mood).
    ChangeMoodEvent<override><native>:listenable(tuple(sidekick_mood, sidekick_mood)) = external {}

    # Request to play a given reaction on the sidekick.
    # This reaction is not guaranteed to play immediately; instead, the StartPlayReactionEvent should be used to monitor this.
    # This will fail if the Sidekick cannot play the given reaction.
    PlayReaction<override><native>(Reaction:sidekick_reaction)<transacts><decides>:void

    # Signaled when the Sidekick starts to play a reaction, returns the reaction that started playing.
    StartPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}

    # Signaled when the Sidekick ends playing a reaction, returns the reaction that played.
    StopPlayReactionEvent<override><native>:listenable(sidekick_reaction) = external {}

    # Get the agent that owns this Sidekick.
    GetOwningAgent<native><public>()<transacts><decides>:agent

    # Is the Sidekick visible?
    var Show<override>:logic = external {}

    # The Sidekick will run animations to react to the state of the player. Is this system enabled?
    var AutomaticReactionsEnabled<public>:logic = external {}

    # Sidekicks have a built-in player interaction; this can be disabled by setting this to false.
    var DefaultInteractionEnabled<public>:logic = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Show` | `logic` | Whether it is visible |
| `AutomaticReactionsEnabled` | `logic` | Whether it reacts to the player on its own |
| `DefaultInteractionEnabled` | `logic` | Whether the built-in interaction works |
| `MoodOverride` | `?sidekick_mood` | Fixes the mood. `false` means automatic |
| `ChangeMoodEvent` | `listenable(tuple(sidekick_mood, sidekick_mood))` | The mood changed (before, after) |
| `StartPlayReactionEvent` | `listenable(sidekick_reaction)` | A reaction started |
| `StopPlayReactionEvent` | `listenable(sidekick_reaction)` | A reaction ended |

## Functions
| Function | Description |
| --- | --- |
| `GetOwningAgent` | Returns the owner. Fails if there is none |
| `PlayReaction` | Asks for a reaction. Fails if it cannot be done |
| `GetMood` | Returns the current mood |

## Related
- [sidekick_component](../sidekick_component/README.md)
- [sidekick_reaction](../sidekick_reaction/README.md)

# sidekick_component

> Summary: Sets a Sidekick's mood and has it react: cheer, dance and so on. It is shared by NPC Sidekicks and the ones players bring with them.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## When to use it
What you actually find on an entity is one of the two built on it. If your code should work for both, take a `sidekick_component` as the parameter.

- NPC Sidekick: [npc_sidekick_component](../npc_sidekick_component/README.md)
- The Sidekick a player has equipped: [equipped_sidekick_component](../equipped_sidekick_component/README.md)

## How to use it
This makes a Sidekick dance at the goal and waits for it to finish.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }

DanceAtGoal(Sidekick:sidekick_component)<suspends>:void =
    if (Sidekick.PlayReaction[sidekick_reaction.Dance]):
        race:
            Sleep(10.0)
            loop:
                Finished := Sidekick.StopPlayReactionEvent.Await()
                if (Finished = sidekick_reaction.Dance):
                    break
```

`PlayReaction[]` is a request, and the reaction may not start right away. To wait for the end, watch `StopPlayReactionEvent` for the one you asked for. The time limit keeps the code from waiting forever if it never starts.

## Behavior and notes
### Mood
A Sidekick's mood normally follows what happens in the game. Put a value in `MoodOverride` and it stays in that mood. Set it to `false` to go back to automatic.

```verse
set Sidekick.MoodOverride = option{sidekick_mood.Worried}
```

`ChangeMoodEvent` passes the mood before and after the change.

### Idle behavior
Little idle animations are on from the start. If you want the Sidekick to stay still during a conversation, set `IdleAnticsEnabled` to `false`.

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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `MoodOverride` | `?sidekick_mood` | Fixes the mood. `false` means automatic |
| `IdleAnticsEnabled` | `logic` | Whether it plays idle animations |
| `ChangeMoodEvent` | `listenable(tuple(sidekick_mood, sidekick_mood))` | The mood changed (before, after) |
| `StartPlayReactionEvent` | `listenable(sidekick_reaction)` | A reaction started |
| `StopPlayReactionEvent` | `listenable(sidekick_reaction)` | A reaction ended |

## Functions
| Function | Description |
| --- | --- |
| `PlayReaction` | Asks for a reaction. Fails if this Sidekick cannot do it |
| `GetMood` | Returns the current mood |

## Related
- [sidekick_reaction](../sidekick_reaction/README.md)
- [sidekick_mood](../sidekick_mood/README.md)

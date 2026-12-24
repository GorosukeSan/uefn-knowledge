# npc_sidekick_component

> Summary: Controls a Sidekick that you spawned as an NPC. It can also take the look of the Sidekick a player has equipped.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## How to use it
Moods and reactions work as described on [sidekick_component](../sidekick_component/README.md). What this one adds is `ApplyEquippedSidekickCosmetic[]`, which copies a look.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Gives the NPC the look of the agent's own Sidekick
DressLikeSidekickOf(Npc:entity, Owner:agent):void =
    if:
        Sidekick := Npc.GetComponent[npc_sidekick_component]
        Sidekick.ApplyEquippedSidekickCosmetic[Owner]
    then:
        Print("Look applied")
        if (Sidekick.PlayReaction[sidekick_reaction.Happy]) {}
```

Keep the reaction out of the first `if` condition. If it failed there, the copied look would be rolled back too.

`ApplyEquippedSidekickCosmetic[]` fails when either of these is true.

- The NPC's definition does not use a Fortnite Sidekick look
- The agent has no Sidekick equipped in their locker

Some players do not own a Sidekick, so let the game carry on with the original look when it fails.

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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `MoodOverride` | `?sidekick_mood` | Fixes the mood. `false` means automatic |
| `ChangeMoodEvent` | `listenable(tuple(sidekick_mood, sidekick_mood))` | The mood changed (before, after) |
| `StartPlayReactionEvent` | `listenable(sidekick_reaction)` | A reaction started |
| `StopPlayReactionEvent` | `listenable(sidekick_reaction)` | A reaction ended |

## Functions
| Function | Description |
| --- | --- |
| `ApplyEquippedSidekickCosmetic` | Copies the look and customizations of the agent's equipped Sidekick to this NPC |
| `PlayReaction` | Asks for a reaction. Fails if it cannot be done |
| `GetMood` | Returns the current mood |

## Related
- [sidekick_component](../sidekick_component/README.md)
- [npc_spawner_device](../npc_spawner_device/README.md)
- [NPC spawners and controlling NPCs](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)

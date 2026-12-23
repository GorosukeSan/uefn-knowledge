# Player state tags (string state IDs plus reference counts)

> Summary: Represent "where the player is / what they are doing" as a per-player set of string state IDs, and decide declaratively with Required / Disallowed whether input, UI, rewards and analytics are allowed. Manage overlapping sources by reference count.
> Applies to: UEFN v44.10 | Confidence: Unverified (a design pattern; API names were checked against the declarations in the v43.00 digest; points checked on v44.10 are marked in the text)

## Problem / Background
- A Verse `tag` attaches to an entity. An `agent` is an entity, so players can carry tags too (8), but tags are types and do not suit states added by data or counting per source.
- If each feature asks directly "is the player in feature A?" or "in feature B?", the branching spreads out key by key.
- If several Volumes / activities add and remove the same ID, the ID is removed the moment the player leaves one of them (state is a set without duplicates).

## Solution

### 1. Make state IDs constants and conditions declarative
- A player-management component holds `[player][]string`. Gather the IDs in a constants file (`"featureA"`, `"featureB.playing"`, and so on).
- Input keys, analytics and reward rules are conditioned with `RequiredIDs` (all required) / `DisallowedIDs` (not allowed if any one is present), and you do not write per-key Verse branches.
- Make menu availability, auto-closing of an open menu and showing the HUD entry point **read the same DisallowedIDs**.

### 2. Give each activity its own ID
If several activities add and remove a shared ID, the end of one lifts the restriction of another. An activity (activity A, B, C) has its own ID while the player takes part. Always remove it on leave, end and forced reset (if you forget, for example, the player is sent to the exit every time).

### 3. Reference-count overlapping sources
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# The player-management side (our own): the entry point for adding and removing state IDs
player_state_registry<public> := class:
    AddState<public>(P:player, StateID:string):void = {}
    RemoveState<public>(P:player, StateID:string):void = {}

# The component on the granting side (for example a Volume). Whatever receives enter/leave notifications calls OnEnter / OnLeave
zone_state_component<public> := class<final_super>(component):
    @editable
    StateID:string = "zone"

    var InsideCount:[player]int = map{}
    Registry:player_state_registry = player_state_registry{}

    OnEnter<public>(P:player):void =
        N := InsideCount[P] or 0
        if (set InsideCount[P] = N + 1) {}
        if (N = 0) then Registry.AddState(P, StateID)     # grant only on 0→1

    OnLeave<public>(P:player):void =
        N := InsideCount[P] or 0
        if (N > 0, set InsideCount[P] = N - 1) {}
        if (N = 1) then Registry.RemoveState(P, StateID)  # remove only on 1→0
```
(type-checked, v44.00)
- Treat leaving, the final defeat, respawn, a forced teleport and the end of a round as Leave too (cases where no enter/leave event arrives).
- Make child Volumes enableable, remember enters and leaves while disabled, and reflect them to the people inside when enabled.
- Adding and removing input mappings for UI follows the same reference-counting scheme.
- In a scheme without ownership per source (a reference count or an owner key), if an enter event arrives before registration the state drifts (unverified; raised by static analysis).

### 4. Hierarchical IDs
An ID component joins the ID component of the nearest parent entity with `.` to make an ID such as `Group.Item`. If you put an entity without an ID component in between, the prefix is lost. Always change the ID of a duplicated placement. Hold references on the referencing side as entity references ([EditableDesign](EditableDesign.md)).

### 5. Report changes as differences
A reporter that receives a state-update event sends the difference from the previous set as entered / exited. Even if one notification is missed, the next one brings it back to consistency.

### 6. Delivery goes through two routes, scene_event and a public event
A scene_event that is cached on tagged entities and sent does not reach runtime-created entities, so provide a public `event(tuple(player, []string))` alongside it ([SceneEventRouting](SceneEventRouting.md)).

### 7. Alternative: an enum state plus a change event
Another approach is to give each per-player controller a `player_state` enum and a `StateChangedEvent`. It cannot hold several states at once, but it is simple ([PerPlayerEntityPattern](PerPlayerEntityPattern.md)).

### 8. A tag on the agent survives respawn (verified, v44.10)
- The character entity (`Agent.GetFortCharacter[].GetEntity[]`) is replaced by another entity on respawn and its tags do not carry over. The tag on the agent stayed. Put state that must survive respawn on the agent, and state of the current body on the character.
- For overlapping sources, keep the `tag_key` returned by `AddTag` per source and remove only your own with `RemoveTag[Key]` (`RemoveAllTags` removes every tag of that type).

```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

player_state_tag := class<abstract><castable>(tag){}
state_in_shop := class<final><concrete>(player_state_tag){}

shop_state_component := class<final_super>(component):
    var Keys:[agent]tag_key = map{}

    # Caller: call from the code that receives the enter notification
    EnterShop<public>(Agent:agent):void =
        if (not Keys[Agent]):
            Key := Agent.AddTag(state_in_shop{})
            if (set Keys[Agent] = Key) {}

    # Remove only the tag this component added
    LeaveShop<public>(Agent:agent):void =
        if (Key := Keys[Agent], Agent.RemoveTag[Key]):
            var Rest:[agent]tag_key = map{}
            for (A -> K : Keys, A <> Agent):
                if (set Rest[A] = K) {}
            set Keys = Rest

    IsInShop<public>(Agent:agent)<decides><transacts>:void =
        Agent.ContainsTag[state_in_shop]
```
(type-checked, v44.10)

## Anti-patterns
- Adding and removing a state ID directly in each Volume.
- Sharing the same generic ID among several activities.
- Forgetting to remove a state ID on the leave and respawn paths.

## Related
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [SceneEventRouting](SceneEventRouting.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)

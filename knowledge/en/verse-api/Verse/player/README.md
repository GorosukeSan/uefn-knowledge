# player

> Summary: A participant controlled by a person. It is a kind of [agent](../agent/README.md) and does not include NPCs.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## When to use it
Many events hand you an `agent`. For work that only makes sense for people, such as showing UI, reading input or saving records, write `player[Agent]` to turn it into a `player`. It fails for an NPC, so it also tells the two apart.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Records that persist, keyed by player
var SavedOpenCount:weak_map(player, int) = map{}

# Goes on the same entity as an interactable_component
open_counter_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Interactable := Entity.GetComponent[interactable_component]):
            loop:
                Agent := Interactable.SucceededEvent.Await()
                # Count people only
                if (Player := player[Agent]):
                    AddOpen(Player)

    AddOpen(Player:player):void =
        if:
            Player.IsActive[]
            NewCount := (SavedOpenCount[Player] or 0) + 1
            set SavedOpenCount[Player] = NewCount
        then:
            Print("opened {NewCount} times")
```

When you keep records in a `weak_map(player, …)`, check `IsActive[]` every time you read or write. Using the `player` of someone who has left as a key is a runtime error, not a failure, and stops your code. Check again after any wait, even for the same person. Such a `weak_map` is your island's save data and cannot be removed after publishing, so settle its shape first ([save data patterns](../../../uefn/01_VerseLanguage/SaveDataPatterns.md)).

## Behavior and notes
`IsActive[]` does not start failing the instant someone leaves. When [PlayerRemovedEvent](../../Fortnite/fort_playspace/PlayerRemovedEvent.md) arrives, it still succeeds for the person who left (v44.10). To find out whether someone is here now, look for them in the list with `GetPlayers().Find[Player]`. Use the same check for cleanup when a player leaves.

A `player` is also an [entity](../entity/README.md), but you cannot attach things to it. Both `AddComponents` and `AddEntities` are ignored without an error (v44.10). To put a light above someone's head, attach it to the character's entity ([attaching things to people](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)).

`AddTag` does work. Unlike the character's entity, the `player` is not replaced on respawn, so a mark such as "has the key" survives if you put it here.

To find where something appears on the person's screen, use [ProjectWorldToViewport](ProjectWorldToViewport.md).

## Declaration
```verse
player<native><public> := class<unique><persistent><module_scoped_var_weak_map_key><epic_internal>(agent):
    # Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding player having joined the game and not yet left. Using a `player` as a module-scope `var` `weak_map` key when this method fails results in a runtime error.
    IsActive<native><public>()<decides><reads>:void
```

## Functions
| Function | Description |
| --- | --- |
| `IsActive` | Succeeds when the player can be used as a `weak_map(player, …)` key. Still succeeds at the moment they leave |
| [ProjectWorldToViewport](ProjectWorldToViewport.md) (extension) | Returns where a world position appears on the screen |
| `DeprojectViewportToWorld` (extension) | Returns the origin and direction of a ray going into the world from a point on the screen |

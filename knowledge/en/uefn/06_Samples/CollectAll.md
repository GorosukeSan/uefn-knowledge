# Open the goal when everything is collected

> Summary: Use this when only players who have collected every item may use the goal. The number of items left can be passed to a display.
> Applies to: UEFN v44.10

## Problem / Background
Adding one to a counter on every touch counts the same item twice. The goal also has to be open for one player and closed for another, and the display needs to know how many items are left.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

# The numbers for one player, passed to a display
collect_count<public> := struct<computes>:
    Player<public>:player
    Remaining<public>:int
    Total<public>:int

# One on the shared parent entity of the items and the goal. Remembers who took what
collect_tracker_component<public> := class<final_super>(component):
    ChangedSignal:event(collect_count) = event(collect_count){}

    var Items:[]entity = array{}
    var Taken:[player][]entity = map{}
    var Subscriptions:[]cancelable = array{}

    # Announces a change in the numbers
    ChangedEvent<public>():listenable(collect_count) =
        ChangedSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Items = for (Child : Entity.GetEntities(), Child.GetComponent[collect_item_component]):
            Child
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(Forget)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Taken = map{}
        (super:)OnEndSimulation()

    # Called by an item. Each item counts once per player
    Collect<public>(Player:player, Item:entity):void =
        Mine := Taken[Player] or array{}
        if (not Mine.Find[Item], set Taken[Player] = Mine + array{Item}):
            ChangedSignal.Signal(GetCount(Player))

    GetCount<public>(Player:player)<reads>:collect_count =
        collect_count{Player := Player, Remaining := GetRemaining(Player), Total := Items.Length}

    GetRemaining<public>(Player:player)<reads>:int =
        Mine := Taken[Player] or array{}
        Rest := for (Item : Items, not Mine.Find[Item]):
            Item
        Rest.Length

    # Succeeds for a player who has collected everything
    IsComplete<public>(Player:player)<decides><reads>:void =
        Items.Length > 0
        GetRemaining(Player) = 0

    # Rebuild the map without the player who left
    Forget(Leaving:player):void =
        var Kept:[player][]entity = map{}
        for (Player -> Mine : Taken, Player <> Leaving):
            if (set Kept[Player] = Mine) {}
        set Taken = Kept

# Attach to the entity of one item
collect_item_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if:
            Agent := Other.GetComponent[possessable_component].Agent?
            Player := player[Agent]
            Tracker := Entity.GetParent[].GetComponent[collect_tracker_component]
        then:
            Tracker.Collect(Player, Entity)

# Attach to the goal entity. Only players who have collected everything can use it
collect_goal_component<public> := class<final_super>(basic_interactable_component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Subscriptions = array{SucceededEvent.Subscribe(OnReached)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
        Tracker := Entity.GetParent[].GetComponent[collect_tracker_component]
        Tracker.IsComplete[player[Agent]]

    # Write what happens at the goal here
    OnReached(Agent:agent):void =
        Print("Goal reached")
```

### How it flows
1. At the start, `collect_tracker_component` finds the items among its direct children.
2. When a player touches an item, it tells the parent's `collect_tracker_component` "this player took this one".
3. If that player had not taken it yet, the tracker records it and sends the number left through `ChangedEvent`.
4. `CanInteract` on the goal decides who may use it and lets through only players with nothing left.

Records are per player. Someone else taking an item first does not use yours up, so the items stay in place.

[Collect coins on touch and respawn them](CoinPickup.md) increases a count and counts the same coin again and again. This sample remembers which items were taken and checks whether the set is complete.

### Explanation
#### Remember the items, not a number
```verse
    var Taken:[player][]entity = map{}
```
If you only add to a number, touching the same item twice makes two. Remembering the item entities lets `Find` answer "already taken?", and the number left follows from it.

The key is the `player`, not the body. A respawn gives the player a new body entity but the `player` is the same, so what they collected survives an elimination.

#### Put "not taken yet" and "recorded" in one condition
```verse
        Mine := Taken[Player] or array{}
        if (not Mine.Find[Item], set Taken[Player] = Mine + array{Item}):
            ChangedSignal.Signal(GetCount(Player))
```
For an item already taken, the `set` is never reached and no notice is sent. Either failure means "do nothing", so they share one `if`. The notice is in the body so that the count is read after the record is settled.

#### Recount what is left every time
```verse
        Rest := for (Item : Items, not Mine.Find[Item]):
            Item
        Rest.Length
```
A separate "remaining" variable would store the same fact in two places, and forgetting to update one would put them out of step. A `for` returns an array of only the elements that pass its conditions, so its length is the number left.

#### Zero items is not "complete"
```verse
        Items.Length > 0
        GetRemaining(Player) = 0
```
When no items are found, the number left is 0 from the start. `Items.Length > 0` comes first so a wrong setup does not leave the goal open. A `<decides>` function succeeds only when every line succeeds.

#### Refuse at the goal before the interaction
```verse
        (super:)CanInteract[Agent]
        Tracker := Entity.GetParent[].GetComponent[collect_tracker_component]
        Tracker.IsComplete[player[Agent]]
```
`CanInteract` decides per agent, so the same goal is open for players who are done and closed for the others. Leaving out the `(super:)` line would skip the parent's own checks, such as `Disable` ([CanInteract](../../verse-api/Verse/interactable_component/CanInteract.md)).

`CanInteract` is `<reads>`, so `IsComplete` and `GetRemaining`, which it calls, are `<reads>` as well.

#### Give the display struct computes
```verse
collect_count<public> := struct<computes>:
    Player<public>:player
    Remaining<public>:int
    Total<public>:int
```
"Whose, how many left, out of how many" travels together, so the receiver can draw without looking anything up. Without `<computes>`, creating this `struct` inside `GetCount`, which is `<reads>`, is error V3512 ([struct](../../verse-language/struct.md)).

#### Use Subscribe because no touch may be lost
```verse
            set Subscriptions = array{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}
```
[Collect coins on touch and respawn them](CoinPickup.md) uses an `Await` loop because it wants to ignore overlaps after the coin is taken. Here, two players touching one after the other must both be recorded. Each touch is handled at once with no waiting, so `Subscribe` fits. In exchange, `OnEndSimulation` has to cancel it.

#### Remove players who left
On `PlayerRemovedEvent`, the map is rebuilt from the players who stay. Someone who rejoins starts over. A player who joins midway has no record yet, and `or array{}` makes them start empty.

### How to place it
1. Create an empty entity and add `collect_tracker_component`.
2. As direct children, place the items with `mesh_component` and `collect_item_component`. Use overlap meshes.
3. Also as a direct child, create the goal with `mesh_component` and `collect_goal_component`.
4. Set the goal's `CannotInteractMessage` to something like "There are items left".
5. Write what happens at the goal in `OnReached`.

### Variations
#### Collect together as a group
Replace `Taken`, `Collect` and `GetRemaining` in `collect_tracker_component`.

```verse
    var Taken:[]entity = array{}

    Collect<public>(Player:player, Item:entity):void =
        if (not Taken.Find[Item]):
            set Taken += array{Item}
            Hide(Item)
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                for (Member : Playspace.GetPlayers()):
                    ChangedSignal.Signal(GetCount(Member))

    # Hide an item from everyone once somebody takes it
    Hide(Item:entity):void =
        if (Mesh := Item.GetComponent[mesh_component]):
            set Mesh.Visible = false
            set Mesh.Queryable = false

    # The number left is the same for everyone
    GetRemaining<public>(Player:player)<reads>:int =
        Rest := for (Item : Items, not Taken.Find[Item]):
            Item
        Rest.Length
```
Everyone shares one array of taken items. Each item lowers the number left for everybody, so a notice goes out for every player. Nobody needs a taken item any more, so `Hide` turns off its look and its overlap.

The record is no longer per player, so remove `Forget` and the `PlayerRemovedEvent` subscription, and change `OnEndSimulation` to `set Taken = array{}`. What a leaver collected stays, so losing players midway never makes the goal unreachable. The item and goal components are used as they are.

#### Show progress as a bar
Remove the demo `OnSimulate` from `progress_bar_hud_component` in [Show progress as a bar](ProgressBarHud.md) and add that component to the same entity.

```verse
# Attach to the same entity as collect_tracker_component and progress_bar_hud_component
collect_hud_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if:
            Tracker := Entity.GetComponent[collect_tracker_component]
            Playspace := Entity.GetPlayspaceForEntity[]
        then:
            set Subscriptions = array:
                Tracker.ChangedEvent().Subscribe(Show)
                Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)

    OnSimulate<override>()<suspends>:void =
        # Wait one frame for the other components to begin
        Sleep(0.0)
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnPlayerAdded(Player:player):void =
        if (Tracker := Entity.GetComponent[collect_tracker_component]):
            Show(Tracker.GetCount(Player))

    Show(Count:collect_count):void =
        if (Bar := Entity.GetComponent[progress_bar_hud_component], Count.Total > 0):
            Collected := Count.Total - Count.Remaining
            Bar.SetProgress(Count.Player, (Collected * 1.0) / (Count.Total * 1.0))
```
It draws when the count changes, at the start, and when a player joins midway. For a text display, the same `Show` receives `Count.Remaining`.

#### Start over every round
```verse
# Add using { /Fortnite.com/Game }, and add this at the end of OnBeginSimulation
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions += array{Manager.SubscribeRoundEnded(OnRoundEnded)}

# Add to the class
    OnRoundEnded():void =
        set Taken = map{}
        # Tell the displays that everyone starts over
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                ChangedSignal.Signal(GetCount(Player))
```
Emptying the record alone would leave a bar or other display as it was in the previous round, so a notice goes out for every player.

In the group version, write `array{}` instead of `map{}`, and set `Visible` and `Queryable` of the hidden meshes back to `true`.

## Anti-patterns
- Putting items under another entity. Only direct children are counted, and items elsewhere are not recorded when touched.
- Removing an item midway. Items are counted once at the start, so a removed one still counts as left and the set can never be completed.
- Expecting a taken item to disappear. It stays visible to the player who took it. To hide it only from them, create the visual entity at runtime and use `SetPresentableToPlayers` (item 3 of [Runtime entity construction, prefabs, following, and cleanup](../02_SceneGraphDesign/RuntimeEntityConstruction.md)).
- Expecting the record to be saved. It lasts for the session; for persistence, see [Reading, writing and changing the schema of save data](../01_VerseLanguage/SaveDataPatterns.md).

## Related
- [A door only key holders can open](KeyAndDoor.md)
- [Show progress as a bar](ProgressBarHud.md)
- [Cleanup on player leave](../04_Gameplay_Platform/PlayerLeaveCleanup.md)

# Patterns for creating per-player entities / objects

> Summary: Write per-player HUDs, input, effects and state either (a) by creating view entities under a per-player slot entity, or (b) by gathering them into a per-player controller object. Keep creation and cleanup for mid-game joins, leaves and shutdown in one place.
> Applies to: UEFN v44.10 | Confidence: Unverified (a design pattern; API names were checked against the declarations in the v43.00 digest; points checked on v44.10 are marked in the text)

## Problem / Background
- If each feature keeps its own `[player]` map, cleanup is missed on leave and mid-game joiners are missed.
- Per-player display (things only that player sees) can only be separated per entity.
- Neither your own component nor a child entity can be attached to a player's (`player` / `agent`) entity. `AddComponents` / `AddEntities` are ignored without an error; only tags stick (verified, v44.10). So create a separate per-player slot entity / controller object and keep the per-player data there.

## Solution
The type names below, such as `player_registry_component`, `player_added_event`, `player_view_set` and `player_controller`, are our own, written as examples for this pattern; they are not official types.

### Method A: player_registry → slot → attachment → view (an entity tree)
```
SimulationEntity
└─ PlayerRegistry (player_registry_component)
   ├─ Slot_P1  ← created at runtime for each participant
   │  ├─ View_Hud   (hud_view_component)   ← created by an attachment
   │  └─ View_Input (input_view_component)
   └─ Slot_P2 ...
```
- The registry creates a slot entity as a child for each participant and sends `player_added_event` / `player_removed_event` to everyone.
- The attachment base component (abstract; derived classes implement `CreateView`) creates a view under every slot when it starts, and for mid-game joiners creates one on the added event. When it stops, it sends `detach_event{Source}` so the views remove themselves.
- Notifications from the original component go to the views through a forward event; views of the same player talk to each other through a `player_event` sent with SendDown from the slot (SendToPlayer).
- Only one attachment-derived component can be on an entity, so create a separate entity under the same parent and attach them one each.

### Method B: a per-player controller object
```verse
# fragment (player_state is our own enum)
player_controller<public> := class:
    Player<public>:player
    var State<public>:player_state = player_state.Idle
    var Cancelables:[]cancelable = array{}
    var AttachedEntities:[]entity = array{}
    DisposedEvent<public>:event() = event(){}
    Dispose<public>():void =
        for (C : Cancelables):
            C.Cancel()
        for (E : AttachedEntities):
            E.RemoveFromParent()
        DisposedEvent.Signal()
```
- A Manager holds `[player]player_controller`, creates one on join plus `spawn{Run()}`, and on leave calls `Dispose()` and removes it from the map.
- Other components only need to write `race: Controller.DisposedEvent.Await() / loop: ...` to end their per-player loops on leave.
- Gather here the state (where the player is playing and so on) with its `StateChangedEvent`, Widgets, reference-counted locks and attached entities.

#### Sample: Method B end to end

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }
using { /Fortnite.com/Playspaces }

player_session := class:
    Player:player
    DisposedEvent:event() = event(){}

    Run()<suspends>:void =
        race:
            DisposedEvent.Await()
            loop:
                Sleep(1.0)
                Print("tick")

player_session_component<public> := class<final_super>(component):
    var Sessions<private>:[player]player_session = map{}
    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            # handle players already there, then subscribe to joins and leaves
            for (Player : Playspace.GetPlayers()):
                Add(Player)
            set Subscriptions = array{
                Playspace.PlayerAddedEvent().Subscribe(Add),
                Playspace.PlayerRemovedEvent().Subscribe(RemovePlayer)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        for (Player -> Session : Sessions):
            Session.DisposedEvent.Signal()
        set Sessions = map{}
        (super:)OnEndSimulation()

    Add<private>(Player:player):void =
        if (not Sessions[Player]):
            Session := player_session{Player := Player}
            if (set Sessions[Player] = Session):
                spawn{Session.Run()}

    RemovePlayer<private>(Player:player):void =
        if (Session := Sessions[Player]):
            Session.DisposedEvent.Signal()
        var Rest:[player]player_session = map{}
        for (Key -> Value : Sessions, Key <> Player):
            if (set Rest[Key] = Value) {}
        set Sessions = Rest
```
(type-checked, v44.10)

`player_session` owns the per-player work and stops through `DisposedEvent` both when the player leaves and when the component ends. Entries are removed from the map too, so nothing carries over. It is type-checked only and has not been run in UEFN.

### Method C: hold the view-creating part as a field (do not inherit the attachment base)
Instead of inheriting the abstract attachment base of Method A, a component that wants to create views holds a part such as `player_view_set` as a **field** and passes it a function value (or callback) that plays the role of `CreateView`.
```verse
# fragment (player_view_set and hud_view_component are our own parts)
hud_component<public> := class<final_super>(component):
    var Views<private>:player_view_set = player_view_set{}    # a part that holds the view entity for each slot and its cleanup
    OnSimulate<override>()<suspends>:void =
        Views.Run(Entity, MakeHudView)                       # the part handles existing players → mid-game joiners → removal on leave
    MakeHudView<private>(Player:player):component = hud_view_component{Player := Player}
```
- The restriction of Method A, that only one attachment-derived component can be on an entity, disappears, and one component can hold several kinds of views.
- Inheritance gets no deeper, so a component can stay a concrete `class<final_super>(component)` (step 8 of [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)).
- Unverified (only a type check was run; it was not checked with a UEFN build or at runtime).

### Common principles
1. Create on "handle existing players first, then subscribe to PlayerAdded" ([SubscriptionAndCancelables](SubscriptionAndCancelables.md)).
2. Views and attachments must disappear on both the leave and the shutdown paths (a detach event or Dispose).
3. A dependent Manager has to fetch the controller after it is created, so Await a "ready event" (do not wait with a fixed `Sleep`).
4. For things only that player should see, create the entity at runtime and use `SetPresentableToPlayers` ([RuntimeEntityConstruction](RuntimeEntityConstruction.md)). Unverified (may have changed since v43).
5. Do not send a per-player notification as a global event (one player's achievement would then affect everyone). Use an event or state that identifies the player.

## Anti-patterns
- Keeping a `[player]` map in every feature and leaving cleanup on leave to each of them.
- Attaching several attachment-derived components to one entity.

## Related
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [PlayerStateTags](PlayerStateTags.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)

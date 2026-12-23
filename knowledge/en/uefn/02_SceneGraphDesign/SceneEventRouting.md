# Routing scene_event (when to use SendUp / SendDown / direct calls)

> Summary: When one component needs to notify another, decide between sending a scene_event with SendUp / SendDown, walking the ancestors and calling directly, or exposing a Verse `event`. `SendUp` reaches only ancestors and `SendDown` only descendants, never sibling entities. This prevents the "notification never arrives" bug.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- `Entity.SendUp(E)` travels from the entity itself up to its ancestors, and `Entity.SendDown(E)` from the entity itself down to its descendants. **Sibling entities and other branches are never reached**, and no error is raised.
- Failure example: a player-management component placed directly under the SimulationEntity called `Entity.SendDown(DefeatEvent)`. Nothing arrived under the sibling feature, which produced the bug "the game does not end when the only player is defeated".
- Caching destination entities by tag search at OnBeginSimulation and sending to them never reaches entities created later at runtime (weapons, for example).

## Solution

### 1. Decide placement from how far each send reaches
| Send | Reach |
|---|---|
| `Entity.SendUp(E)` | the entity's components → parent → … → root |
| `Entity.SendDown(E)` | the entity's components → all descendants |
| Sibling entity | not reached. SendUp to the common parent, or read the parent's state |

- Put the receiver (a HUD, for example) on an **ancestor of the sender** (for SendUp) or a **descendant** (for SendDown).
- For sibling actions, either keep state in a common parent component and read/write it via ancestor lookup, or SendUp to the parent and let the parent SendDown again.

### 2. Send global notifications with SendDown from the SimulationEntity
So that they arrive wherever the receiver sits in the tree, gather world-wide events (player join / leave / respawn / defeat, event start, and so on) into one extension function.

```verse
# fragment
(InEntity:entity).BroadcastToWorld<public>(SceneEvent:scene_event):logic =
    if (SimulationEntity := InEntity.GetSimulationEntity[]):
        SimulationEntity.SendDown(SceneEvent)
    else:
        false
```
- There is no dedicated API for finding siblings as of v43.00. To touch a sibling directly, use FindDescendant* from `GetParent[]` (the entity itself is also included in the result; declared in the digest).

#### Example: deliver to everyone from anywhere

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

match_started_event := class(scene_event):
    RoundNumber:int = 1

# Wherever in the tree it is called, deliver from the SimulationEntity
(InEntity:entity).BroadcastToWorld(SceneEvent:scene_event):void =
    if (Root := InEntity.GetSimulationEntity[]):
        Root.SendDown(SceneEvent)

# Receivers can be anywhere. They do not consume, so other receivers also get it
match_listener_component := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Started := match_started_event[SceneEvent]):
            Print("round {Started.RoundNumber}")
        false

# Reaches even when the sender is a sibling of the receiver
match_sender_component := class<final_super>(component):
    @editable
    StartDelaySeconds:float = 3.0

    OnSimulate<override>()<suspends>:void =
        Sleep(StartDelaySeconds)
        Entity.BroadcastToWorld(match_started_event{RoundNumber := 1})
```

Try attaching `match_sender_component` and `match_listener_component` to sibling entities. A plain `Entity.SendDown` would not reach in this layout, but delivering from the SimulationEntity does. `SendDown` is no_rollback, so the extension function cannot be marked `<transacts>`.

### 3. Call components on the same entity directly
When logic and presentation components sit side by side on one entity and the presentation must be swappable, do not use a scene_event; collect the components on the same entity and call them directly.

```verse
# fragment
NotifySelf():void =
    for (Component : Entity.GetComponents(), View := view_component[Component]):
        View.Refresh()
```

### 4. Choosing a mechanism (the criterion: "could there be two or more receivers later?")
| Situation | Mechanism |
|---|---|
| The sender does not know the receiver, or receivers may grow (volume enter/exit, a result received by rewards, results screen and analytics, a price change received by a price display) | scene_event with SendUp / SendDown (receivers do not consume it) |
| Exactly one receiver, and you only call a function | Walk ancestors / search the world and call directly ([ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)) |
| Several receivers of the same kind under one parent, and only one specific one should act (for example two Widgets) | Collect them at startup with `FindDescendantComponents` and call directly (SendDown opens both; if the two live on different child entities, the close notification is consumed by whichever receives it first. For components on the same entity, both received it even when one consumed it. Partially verified (v43.00)) |
| Local one-to-one (Widget → target feature, and so on) | Plain `event(tuple(player, ...))` |
| Anyone should be able to subscribe, including runtime-created entities | Give the manager component a public `event(T)` and use it **together with** the scene_event |

### 5. Add a public event for runtime-created entities
```verse
# fragment
player_registry_component<public> := class<final_super>(component):
    StateChangedEvent<public>:event(tuple(player, []string)) = event(tuple(player, []string)){}
    # the scene_event goes to tagged entities; anyone can Await the event
```
The receiver does `loop: Payload := Registry.StateChangedEvent.Await() ...` in `OnSimulate`. Since v43 your own `event(t)` can also be `Subscribe`d (a cancelable is returned; the callback is called at runtime and not after Cancel; Partially verified (v43.00)). Up to v42 this was impossible (3506) and you could only Await. When you subscribe, manage the cancelable by lifetime ([SubscriptionAndCancelables](SubscriptionAndCancelables.md)).

### 6. Carry the source to avoid receiving the wrong event
If a Router that receives the same event type also exists among descendants, give the event a `SourceEntity` and handle it only when `Event.SourceEntity = Entity`.

### 7. Where to put event types
Collect them in one file per feature and comment each type with "direction (SendUp / SendDown), sender, receiver, whether it may be consumed".

### 8. A child rephrases and SendUps again (generic event → meaningful event)
When you want the parent to see a meaningful event (area enter/exit) instead of a child entity's generic one (volume enter/exit), have the child component receive it in `OnReceive` and **SendUp it again as a different type** (without consuming it). Example: place a shared detection component ([VolumeZoneDesign](VolumeZoneDesign.md), 3) and a component holding the "area name" on each area's floor entity, rephrase `zone_entered_event` (only for its own volume) as `named_area_entered_event{Player, AreaName, Area}` and SendUp. The HUD component on the root entity that has all the floors as children receives it and shows the area name at the lower right for each player (see 3 in [03_UI_Presentation/FortniteHUDControl](../03_UI_Presentation/FortniteHUDControl.md)). Partially verified (v43.00).

```verse
# fragment
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Entered := zone_entered_event[SceneEvent], Entered.Volume = Entity):
        Entity.SendUp(named_area_entered_event{Player := Entered.Player, AreaName := AreaName, Area := Entity})
    else if (Exited := zone_exited_event[SceneEvent], Exited.Volume = Entity):
        Entity.SendUp(named_area_exited_event{Player := Exited.Player, AreaName := AreaName, Area := Entity})
    false
```
- The receiver keeps the "current area" per player and clears it only when the exited name equals the current name (so the new name survives when the player enters the neighboring area first and then leaves the old one).
- A floor must be a child of the HUD entity or its SendUp will not arrive (the table in 1).

## Anti-patterns
- Broadcasting with `Entity.SendDown` from a management component directly under the root (siblings are not reached).
- Placing the HUD as a sibling of the sender.
- Assuming "there is only one receiver", triggering specific behavior with a scene_event, and later getting double execution or contention when receivers grow.
- Caching destinations once by tag search and leaving runtime-created entities unreached.
- Resolving the owner of a weapon or similar (a custom helper that walks ancestors to find the agent) only once at the top of OnSimulate (it fails before the item enters the inventory and stays dead). Resolve it again on every event.

## Related
- [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [VolumeZoneDesign](VolumeZoneDesign.md)
- [03_UI_Presentation/FortniteHUDControl](../03_UI_Presentation/FortniteHUDControl.md)

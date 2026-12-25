# Designing area detection (Volume / zone)

> Summary: How to get "player entered / left" for a zone. In v44.10 the player can be read from the `possessable_component` of the character entity passed by `EntityEnteredEvent`. In v43.00 it could not be extracted and position polling was used (still valid). Make detection one shared component per entity (has-a + scene_event) and gate it by round.
> Applies to: UEFN v44.10

## What changed in v44.10
Where the v43.00 records below differ, use this section.
- `EntityEnteredEvent` passes the character entity, and the agent (player) can be read from `Other.GetComponent[possessable_component].Agent?`.
- Enter/exit events arrived even with `Collidable = false`.
- What lets people pass through is `Queryable = false`. With only `Collidable = false` people are still blocked (and can stand on it). With `Queryable = false`, `EntityEnteredEvent` and `FindOverlapHits` stop working too.
- So for an area that should detect without pushing people out, use a mesh whose collision profile is overlap. With the standard cube as the area, people who enter are pushed out.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

# Attach to the same entity as the area mesh
zone_event_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array{
                Mesh.EntityEnteredEvent.Subscribe(OnEntered),
                Mesh.EntityExitedEvent.Subscribe(OnExited)}

    OnEndSimulation<override>():void =
        for (S : Subscriptions):
            S.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if (Agent := Other.GetComponent[possessable_component].Agent?, Player := player[Agent]):
            Print("entered")

    OnExited(Other:entity):void =
        if (Agent := Other.GetComponent[possessable_component].Agent?, Player := player[Agent]):
            Print("exited")
```
(type-checked, v44.10)

## Problem / Background
- `mesh_component.EntityEnteredEvent` fires when "another entity starts overlapping". In v43.00 the following was found.
  - For it to fire, the mesh must have a **simple collision**, a collision profile that lets overlaps through (such as OverlapAll), and **Collidable=true**. If any is missing, it never fires. The digest only says "turning off Queryable also stops the enter/exit events".
  - One event also arrives at the moment a player enters. But the entity it passes could not be cast to any of `agent[ ]`, `fort_character[ ]` (→ `GetAgent[]`), or the parent's `agent[ ]`, so **we could not tell who entered**.
  - Overlaps with floor and fence actors placed by PCG and the like also arrive in large numbers right after start.
- Up to v42, a widely used pattern was to make the detection zone Collidable=false / Queryable=true and take enter/exit from EntityEnteredEvent (entity → agent with `agent[Other]`, and if that fails, look for `fort_character` among the components). In v43.00, with Collidable=false no overlap occurred, and even when it did, the player could not be extracted from the entity.
- Verse's mesh_component has no field to change the collision profile (`collision_profile` is for collision_element). The profile is determined on the mesh asset side.
- A Blocking Volume (a UE actor) has no Scene Graph events and does not tell Verse about contact.

## Solution

### 1. Detection method: polling positions
- Every 0.25 seconds, compare the character positions of all players in the playspace against the zone's box extent.
- In v43.00, "entered" and "left" are each obtained once, 0.1 to 0.2 seconds after a teleport. Movement by respawn is also detected.
- Get the box extent by converting the box entity's `GetGlobalTransform()` to UE coordinates with `FromTransform`, and computing from the mesh size × Scale (this uses `/UnrealEngine.com/Temporary/SpatialMath`. Temporary is deprecated in v44.00, so write new code with `/Verse.org/SpatialMath`; see item 1 of [Coordinate mapping and converting a BP Actor to entities](CoordinatesAndBpConversion.md)).
```verse
@editable
HeightMargin<public>:float = 100.0

OnSimulate<override>()<suspends>:void =
    loop:
        Sleep(0.25)
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (P : Playspace.GetPlayers()):
                if (C := P.GetFortCharacter[], C.IsActive[], IsInsideArea(C.GetTransform().Translation)?):
                    Enter(P)
                else:
                    Leave(P)   # also treat as left when there is no character (down or gone)

# When using a 100 cm cube mesh whose origin is the bottom center, expanded by Scale
IsInsideArea(Pos:vector3)<transacts>:logic =
    var Found:logic = false
    for (Area : Areas):
        T := FromTransform(Area.Entity.GetGlobalTransform())
        if:
            Abs(Pos.X - T.Translation.X) <= 50.0 * T.Scale.X
            Abs(Pos.Y - T.Translation.Y) <= 50.0 * T.Scale.Y
            Pos.Z >= T.Translation.Z - HeightMargin
            Pos.Z <= T.Translation.Z + 100.0 * T.Scale.Z + HeightMargin
        then:
            set Found = true
    Found
```
- Have `Enter` / `Leave` hold "whether each player is inside (`[player]logic`)" and a count, and emit an event only when it changes. That prevents duplicates.
- `fort_character.GetTransform()` is in UE coordinates (X forward, Y right, Z up, cm).
- **Make the height margin (HeightMargin) @editable** (default 100). For a thin volume such as a floor plate (small Scale.Z), the character's center sits above the box, so about 300 is needed. `Pos.Z >= Z - HeightMargin`, `Pos.Z <= Z + 100 * Scale.Z + HeightMargin`.
- For a cylinder mesh, check horizontally with `DeltaX² + DeltaY² <= HalfX * HalfY`. Rotation is not considered.
- If you combine it with `Entity.FindOverlapHits()`, keep the position check as the main method and the overlap as a helper.

### 2. Invisible box settings (when also using overlap events)
| Item | Value | Reason |
|---|---|---|
| Simple collision on the mesh asset | One box | Meshes imported from OBJ and the like have none. Without it no overlap occurs |
| Collision profile (asset) | OverlapAll | With BlockAll the player cannot enter |
| Collidable | **true** | In v43.00, false meant no overlap at all (in v44.10 events arrive even with false) |
| Queryable | true | With false the enter/exit events stop (digest) |
| Visible | false | Hides only the appearance |
- With OverlapAll, player movement and teleports are not blocked.
- In v43.00, the overlap event was used only as a "something entered" signal (logging, counting), not to identify the player (for v44.10 see "What changed in v44.10" at the top).
- Keep the return value of Subscribe and Cancel it in OnEndSimulation.

### 3. Detection is one shared component per entity (has-a + scene_event, not inheritance)
- Put one `zone_detector_component` on the volume entity. Only it holds detection (polling, overlap, `[player]fort_character`); **other components do not inherit it** and instead receive from the same entity or an ancestor (so the constraint of [Attaching several components of the same base to one entity](OneComponentPerBasePerEntity.md) does not apply either).
- There are two ways to receive.
  - Receive `zone_entered_event` / `zone_exited_event` in `OnReceive` (SendUp; they carry `Player`, `Character:fort_character`, and the sender `Volume:entity`; not consumed). The receiver tells whether it is its own volume with `Entered.Volume = Entity`.
  - Get it with `Entity.GetComponent[zone_detector_component]` and Await / Subscribe to `PlayerEnteredEvent` / `PlayerExitedEvent` (`listenable(player)`; `MakeProxyListenable` blocks Signal from outside), or call `GetPlayersInside()` / `IsInside[Player]` / `InsideCount()` / `FindCharacterEntity[Player]` / `WaitUntilLeft(Player)`.
```verse
zone_entered_event<public> := class(scene_event):
    Player<public>:player
    Character<public>:fort_character
    Volume<public>:entity

# Receiver (a component on the same entity or an ancestor)
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Entered := zone_entered_event[SceneEvent], Entered.Volume = Entity):
        ...
    false
```
- To notice a forgotten placement, have the receiver Print in OnBeginSimulation if `Entity.GetComponent[zone_detector_component]` is missing.
- At start, set `Mesh.Collidable = true` / `Mesh.Queryable = true` from Verse (to get overlaps; with an OverlapAll mesh the player is not stopped).
- **Gate by round**: pass the polling loop to `fort_round_manager.SubscribeRoundStarted(RunRound)` (it runs immediately if a round is in progress, the callback is cancelled automatically when the round ends, and it does not run when out of scope). With `SubscribeRoundEnded(LeaveAll)`, "send exited for everyone still inside and empty the map". The returned `cancelable` is no_rollback, so put it in a variable before `set`, and Cancel it in OnEndSimulation and call `LeaveAll()`. Keep use of the round manager to a minimum, such as detection and NPC spawning.
```verse
(Owner:entity).SubscribeRounds<public>(Body:type{_()<suspends>:void}):?cancelable =
    if (Manager := Owner.GetFortRoundManager[]):
        Subscription := Manager.SubscribeRoundStarted(Body)
        option{Subscription}
    else:
        false
```
- For a zone's "empty → occupied" / "occupied → empty", the receiver decides from the change in `InsideCount()` (call it only when an event occurs).
- If you inherit a base component and override OnPlayerEntered / OnPlayerExited in a derived class, the editor does not let you attach a second derived class to the same entity. With a shared component + scene_event (has-a), you can add as many receivers as you like.

### 4. Going between player and entity
- **player → the character's entity**: `Player.GetFortCharacter[].GetEntity[]` (v43.00 digest `/Fortnite.com/Characters`: `GetEntity<public>()<transacts><decides>:entity`). Use it for ability and camera targets and for the value of `FindCharacterEntity[Player]`.
- **overlap payload's entity → player**: the three ways tried in v43.00 (`agent[Other]`, `fort_character[Other]` → `GetAgent[]`, `Other.GetParent[]` → `agent`) failed. In v43.00, use the position polling in item 1.
- `entity` has no `GetAgent` (`GetAgent` is a method of `fort_character`). The reverse, `GetEntity`, is on `fort_character`.

### 5. Sensors SendUp because the receiver is unknown
A zone does not know who receives its notification. So send enter/exit up to the parent with SendUp (with information such as which wall). A nested child zone consumes the event only when it does not want the parent to pick it up ([Consuming a scene_event](SceneEventConsumption.md)).

### 6. Measures against overlaps and repeated reactions
- When zones with the same meaning overlap, use a reference count ([Player state tags](PlayerStateTags.md)).
- For repeated reactions at corners and the like, add a per-player cooldown (for example 1.2 seconds).
- With polling, leaving a gap between zones (such as a passage) makes back-and-forth at the boundary less likely.

### 7. Contact detection for a Blocking Volume
Overlay a hidden box mesh, 30 cm larger on each face, at the same position and orientation. Entering it counts as "touched the wall". In v43.00, detect it with the position check in item 1 or with a box configured as in item 2.

### 8. Showing selectively
"Do not show it to people inside" is item 3 of [Runtime entity construction, prefabs, following, and cleanup](RuntimeEntityConstruction.md) (SetPresentableToPlayers).

### 9. A player who spawns inside the range from the start gets no enter event: supplement with a position check
- For a range that assigns a state ID from the mesh's enter event, if a player spawner is inside the range (the player is inside from the start), no enter event arrives and the state is not applied.
- Fix (a common change to the range component): at each trigger for checking (everyone at round start, late join, respawn, forced movement), wait briefly before the first check, then for a fixed time at short intervals compute whether the character's position is inside the box. The box is a basic-shape mesh (a cube from -50 to 50 × scale, including rotation).
- A player added by position gets no exit event, so remove them when they are a little away from the box. Cut the check off with a generation number ([Defensive patterns for asynchronous work](ConcurrencyGuards.md), item 1).

## Anti-patterns
- In v43.00, taking player entry and exit only from overlap events (who entered was unknown).
- In v43.00, waiting for overlap events with the invisible box set to Collidable=false (they did not come).
- Turning off only Visible when you want to stop detection, or turning off Queryable when you only want to hide the appearance.
- Not handling exit on defeat, respawn, or forced teleport (with polling, Leave when there is no character).
- Inheriting a detection base and making a derived class per feature (the editor does not let you attach a second derived class to the same entity; use a shared component + scene_event).
- Using the default HeightMargin with a thin floor plate, so standing on it never counts as "entered".
- Running the polling when out of scope too, or not sending exited for people inside when the round ends.

## Related
- [Attaching several components of the same base to one entity](OneComponentPerBasePerEntity.md)
- [Consuming a scene_event](SceneEventConsumption.md)
- [Player state tags](PlayerStateTags.md)
- [Defensive patterns for asynchronous work](ConcurrencyGuards.md)
- [Runtime entity construction, prefabs, following, and cleanup](RuntimeEntityConstruction.md)
- [Constraints and workarounds of standard Scene Graph components / APIs](SceneGraphApiConstraints.md)

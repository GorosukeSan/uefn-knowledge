# Managing player state tags and area membership

> Summary: How to represent player states such as "in zone A", "in feature B" and "input disabled" as a set of string IDs, and keep them consistent with Volume enter/exit, overlaps and HUD show/hide. Use it on islands where behavior changes per area.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- Verse tags are for entities and cannot be attached to players (there is also no engine-standard tag_component as of v43.00).
- If Volumes that apply the same state overlap, leaving just one of them removes the state.
- A player who was inside a Volume from the start gets no Enter event. Exit may also not arrive on leave, defeat, respawn or teleport.
- Global-reset logic can also restore the HUD hiding of players in unrelated areas.

## Solution

### 1. Hold state as a "per-player set of string IDs" and distribute the differences as occurrences
- The player-management side holds `[player][]string` (a set of state IDs) and fires an update event on every add or remove.
- Receivers (analytics, UI) derive "entered / left" from the difference against the previous set. Even if a notification is missed, the next one makes it consistent.
- Make input keys and UI conditional with two `@editable` lists, "required IDs (all needed)" and "forbidden IDs (not allowed if any one is present)", instead of writing Verse branches per key. If a forbidden ID is added while a UI is open, wait for the update event and close it.
- If zone membership is also expressed by "attaching the zone ID as a state", only the zone that has that ID can react on respawn.

### 2. For overlapping Volumes, count "how many you are inside" and add/remove only on the 0↔1 transition
- The area's parent component holds a per-player InsideCount, grants on 0→1 and removes on 1→0. Make child Volumes enableable, keep recording enter/exit while disabled, and reflect it to those inside when enabled.
- Treat leave, final defeat, respawn, forced teleport and round end as Leave too (cases where no enter/exit event arrives).

### 3. Query "who is inside now" at the moment of firing
- For bulk moves and similar, decide the targets with `volume_device.GetAgentsInVolume()` at the moment the trigger fires. Do not rely on accumulated Enter events.
- Do not subscribe to exited on an entrance Volume (it always arrives right after the teleport at start).

### 4. Keep one shared function that extracts the player from an overlapping entity
```verse
# fragment: an extension-method example. Extracts the player from an overlapping entity
(Other:entity).GetPlayerAgent()<decides><transacts>:player =
    Character := first:
        Component : Other.GetComponents()
        fort_character[Component]
    player[Character.GetAgent[]]
```
- NPCs are agents too, so if you want players only, filter with a `player[]` cast. To judge whether a character entity is "someone's character", compare with `GetFortCharacter[].GetEntity[]` of `Playspace.GetParticipants()` (an item-owner lookup function cannot recognize the character body itself).
- The same kind of extension method tends to be defined repeatedly in each system, so put one copy in a shared utility.
- Make enter/exit detection an abstract base (just override `OnPlayerEntered/Exited(Player, Character)`) and reuse it by inheriting in pads, reward grants, conversation zones and so on.

### 5. Restore the HUD only for "players you hid yourself"
- Give your own HUD-hiding component (one that wraps `hud_controller_device`, etc.) a flag to "restore only the players it hid" and enable it. If a global notification (respawn, forced movement, round end) restores everyone's HUD, it also cancels hiding in other areas, and depending on order they cancel each other out.
- On moving between areas, the order is "leave the previous place (restore), then hide in the new place". The reverse restores it right after hiding.
- Applying a device can bring the HUD back, so keep re-hiding until the movement or fixing completes (one visible frame is acceptable).
- **A "hide the standard HUD" setting applied right after joining or respawning is dropped by the HUD rebuild right after spawn** (Unverified: log evidence only. The client log showed "Tried to Add an already active Scene: …Minimap" and the minimap appeared). This was a case where the HUD-control reason "hide the status display but keep the hotbar" was applied right after joining (simultaneously with the respawn). Re-apply only the HUD part after spawning settles (0.5 seconds later). A reason with the same Key is a replacement, so applying it repeatedly does not stack. Re-applying sound (Audio Mixer) also fades other people listening to the same mix, so handle it separately.

### 6. A Test Player is not a player (Partially verified (v43.00–v43.10, live session))
- A Test Player cannot be cast to `player` and does not appear in `GetPlayers()` / `PlayerAddedEvent`. It does appear in `GetParticipants()` / `ParticipantAddedEvent()` / `ParticipantRemovedEvent()` (the official documentation also recommends the GetParticipants family when testing with Test Players). Features that assume `player` **silently ignore** Test Players.
- Receive the logic you want to check with Test Players (entering a zone, the roster, movement) as `agent`. Keep only UI, rewards and saves as `player`. The HUD teammate list shows "Unnamed Pawn".
- Differences from real players (as of v43.00–v43.10): they take no damage from Verse or from NPCs (not an invincibility setting), have no key input, movement is `unreachable` even 1.5 m away where there is no navmesh, healing items do not work, and in some runs they did not appear at the start point (in some runs after switching to receive as agent, movement to the start point went through). A distant Test Player's body may vanish, leaving only the pickaxe visible. Depending on how participant definitions are placed, you get a validation error (invalid for this use).
- Unverified: Test Players remain on the team after leaving or finishing (they remained in the teammate list of a recording; a single observation).
- **Verify defeat, downs, teams and late joining with two real clients using a second account.** With a Test Player joining late, abnormalities that do not occur with real players appeared, such as "defeated directly without being downed". With only one player there are no teammates, so the player is defeated directly instead of going DBNO. Attach a screen recording to live-session runs so you can compare them later.

### 7. Participant state as one enum per person plus a roster map, one change entry point, and a watchdog on the actual state (Partially verified (v43.10, live session, 2 players))
- If you keep variables with overlapping meaning separately, such as "defeated list", "waiting for late join" and "is last one", then one missed notification (for example the return notification when a round is re-issued) makes them disagree and the end check wrongly fires.
- Make the state one enum per person (for example entering / fighting / respawning / spectating) and give the roster map a single owner component (the removal entry `Remove` goes in the same component). There is one entry point for changes, and each change is processed in the order "notify, end check, class adjustment".
- Compare against the character's actual state with a watchdog every 0.5 seconds and correct what was missed. When fixing, reproduce the bug with the old code and then run the same scenario with the new code.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

participant_state<public> := enum{Entering, Fighting, Respawning, Spectating}

roster_component<public> := class<final_super>(component):
    ParticipantChangedEvent<public>:event(agent) = event(agent){}
    var States<private>:[agent]participant_state = map{}

    # The one entry point for changes. Called by whoever receives the join, defeat or respawn notification
    SetState<public>(Agent:agent, New:participant_state):void =
        if (set States[Agent] = New):
            ParticipantChangedEvent.Signal(Agent)

    # Remove from the roster: delete the state of an agent who left. Called by whoever receives the leave notification.
    # A map element cannot be deleted, so rebuild it with only the agents to keep
    Remove<public>(Agent:agent):void =
        var Remaining:[agent]participant_state = map{}
        for (Key->Value : States, Key <> Agent):
            if (set Remaining[Key] = Value) {}
        set States = Remaining

    # Receiver: on each change, process in the order "end check, then class adjustment"
    # Several Signals in the same frame may be missed (see item 11; Unverified)
    OnSimulate<override>()<suspends>:void =
        loop:
            Agent := ParticipantChangedEvent.Await()
            CheckRoundEnd()
            AdjustClass(Agent)

    CheckRoundEnd():void =
        Print("End check")

    AdjustClass(Agent:agent):void =
        if (States[Agent] = participant_state.Spectating):
            Print("Moved to spectating")
```

### 8. Hold location in two layers: "area (always exactly one)" and "landmark (zero or one)" (a design rule. Unverified)
- An area (zone A, B, C, etc.) is always exactly one per player. A landmark (a fixed viewpoint, in conversation, a hiding place, etc.) is zero or one. Within a layer they are exclusive; across layers they may run in parallel.
- When landmarks overlap (a conversation starts in the middle of a ritual, etc.), hold them as an "array in order of entry (a stack)", and when the later one ends, return to the earlier place.
- For a component that must specify a place, do not let it choose the place with `@editable`; use "an abstract class plus a derived class per place" (→ [02_SceneGraphDesign/AbstractBaseAndKitPattern](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md), item 9).

### 9. How to find gaps in areas, enter/exit and overlaps (Partially verified (v43.10, live session, in-game MCP operation))
- Produce candidates by a static check (reading code), then confirm with "nasty operations" in the game. Typical findings:
  1. Just waiting at an entrance changes the area, and it does not return after leaving.
  2. An exit portal bypasses the state-management component, so body position and state diverge.
  3. A player on the results screen is counted as "idle in zone A" and becomes a target of another event (exclude with a membership mark).
  4. A player who moves to another area while waiting for start stays on the roster and is pulled back later.
  5. A class-change respawn runs another area's cleanup and overwrites the area.
- The countermeasure pattern is "an entry that ends that feature's participation when the area changes" and "restore only those who are in that area". Lower the priority of paths that do not occur on foot, such as teleports, and only record them.

### 10. For a Volume that applies a state ID on its enter event, compensate for "players who spawned inside from the start" by position (Partially verified (v43.10, live-session log))
- A Volume that applies a state ID (such as an entrance area) with `mesh_component.EntityEnteredEvent` gets no enter event when the player spawner is inside the Volume (the player is inside from the start), so the state is not applied. In the log, the HUD hiding for the entrance area appeared only once right after spawn and did not appear again while in the entrance.
- As a fix to the whole Volume part that applies state IDs, **add a position check** at the checkpoints (everyone at round start, late join, respawn, forced-teleport notification):
  1. Wait 0.5 seconds before the first check.
  2. Every 0.5 seconds for up to 15 seconds, compute whether the character's position is inside the Volume's box (a cube mesh is a -50 to 50 cube times scale, including rotation).
  3. A player added by position never gets an exit event, so remove them once they move a little away from the box (decide the threshold per use case). Cancel the check with a generation number.
- Whether `FindOverlapHits` returns characters has not been checked, so it was not used (Unverified). General properties of Volume enter/exit events are in [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md).
- The problem that a Volume's effect (such as hiding the HUD) is dropped by the HUD rebuild right after spawn → the end of item 5.

### 11. Handle state-ID changes by "subscribing, queueing, and having a waiter report in order" (Unverified: a design judged able to miss. Whether it actually misses is Unverified as of v43.00)
- If one `Signal` changes only one thing and the reporter waits one at a time in an `Await` loop, then in places that change several state IDs inside one operation (toggling everyone's ID when switching zones, attaching a zone ID and membership in a row, etc.), the second and later `Signal` may never arrive (Signal is not queued).
- Queue the differences with `event.Subscribe` (from v43.00 your own events are listenable too), wake a waiter with your own event and have it report. The reason not to report directly inside the receiver is that the rule's required/forbidden-ID check would then run "in the middle of the operation that is changing the state IDs".
- Do not queue changes between a round's end and the next start, or changes for players who left the island. If you forget to set N in an "exactly N" rule, it fires for everything, so announce it in the startup log.

## Anti-patterns
- Adding and removing state directly per Volume (overlaps remove it).
- Relying only on the enter event and not applying state to players who spawned inside from the start.
- Managing "who is inside" with Enter/Exit events alone.
- Restoring everyone's HUD in bulk.
- Checking defeat, down and team behavior with Test Players and concluding "it works" (they take no damage and are not players).
- Holding states with overlapping meaning (such as a defeated list and a last-one flag) in separate variables and rewriting them from separate places.

## Related
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [02_SceneGraphDesign/AbstractBaseAndKitPattern](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md)

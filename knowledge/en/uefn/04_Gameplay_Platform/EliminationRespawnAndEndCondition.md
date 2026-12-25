# Elimination, respawn, spectating and end conditions

> Summary: The device events used to detect downed / final elimination / respawn, re-establishing references after a respawn, returning spectators, wipe-out and end detection, and closing reward loopholes. Used in survival-style modes and round-based games. It also covers handling class changes on entry and `Respawn` arriving as an "elimination".
> Applies to: UEFN v44.10

## Problem / Background
- `TeamMemberSpawnedEvent` of Team Settings & Inventory also fires on the first spawn and cannot be told apart from a respawn.
- A respawn recreates the character entity, so the camera's TargetEntity and attached children and components remain on the old entity. The `fort_character` stays the same object, and the `EliminatedEvent` subscription kept firing (v44.10). On v43 builds there is a record of the Eliminated subscription made at round start remaining on the old character.
- A class change on entry (which internally does a Respawn) or a manual respawn arrives as an "elimination".
- Comparing "number eliminated >= number of participants" gives wrong results because a player who left remains in only one of the lists.

## Solution

### 1. Using the events for their purposes
| Judgement | Use | Note |
|---|---|---|
| Downed display | `down_but_not_out_device.AgentDownedEvent` / `AgentRevivedEvent` | Do not make downed alone a game over |
| Final elimination | `team_settings_and_inventory_device.TeamMemberEliminatedEvent` | Fires on the final elimination after the DBNO grace (does not fire on downed) |
| Respawn | The second and later `TeamMemberSpawnedEvent` | The first spawn also arrives |
- Decide once on the player-management side and broadcast it as `eliminated` / `respawned`. Clean up UI, camera, animation and state tags in one place from this notification.

### 2. Tell the first spawn apart with your own set, and beware of late subscription
- Keep a set of players who have already spawned once in the same round, and broadcast only the second and later as respawns.
- If you find the device by tag (up to 2 s) and only then subscribe to `TeamMemberSpawnedEvent`, the notification of a first spawn that happened before subscribing does not arrive, and the first/re-spawn judgement is off by one. Do not make the first-time judgement depend on the spawn event; initialize players as "spawned" at the time of `GetPlayers()`.

### 3. After a respawn, re-establish what was attached to the entity and references to it
- In `RespawnedEvent`, re-establish the camera's follow target, whatever you attached to the character entity, and that entity's subscriptions on the new entity. 
- Do not re-subscribe to `fort_character` events (such as `EliminatedEvent`) on every respawn: in v44.10 the subscription keeps working, so one elimination would then notify you twice. Remember the `fort_character` you subscribed to, and only when a different one comes back, `Cancel` the old subscription and subscribe again. There is then always exactly one subscription, whether or not the object changes ([Bonus points for an elimination streak](../06_Samples/EliminationStreak.md)).
- Comparing whether `fort_character` differs from before does not detect the return, because the same value comes back (v44.10). Check whether `IsActive[]` failed once.
- A new character may not be valid immediately, so obtain it with a finite retry such as up to 10 times at 0.1 s intervals.
- If you treat the global "respawn notification" as leaving, you also remove players who merely came back from an elimination. Judge membership with each feature's own membership list, and do not remove membership on a respawn notification. Keep a player who was eliminated and respawned in the membership, and do not change the denominator of the wipe-out judgement.

### 4. Bring spectators back with Respawn, not Teleport
- A spectator after elimination has no `fort_character`, and `TeleportTo` / `SetGlobalTransform` have no effect. Use `Agent.Respawn(Position, Rotation)` from `/Fortnite.com/FortPlayerUtilities`. Since v44.00 there is also an overload `Agent.Respawn(RespawnTransform:(/Verse.org/SpatialMath:)transform)`, to which an entity's `GetGlobalTransform()` can be passed as is. Calling it on a player who is not eliminated only moved them without replacing the character entity (v44.10).
- On a round reset, separate "active → Teleport, spectating → Respawn". Respawning survivors too resets inventory and HP.
- Convert Scene Graph transforms to UE vector3 / rotation with `SpatialMath.FromTransform` and similar before passing them.

### 5. Unify the end condition as "is there an active person among the current participants?"
- Evaluate only on leave and on elimination, and end when the number of "participants who are not eliminated and not spectating" is 0. If participants remain, GameOver; if nobody is left, Aborted.
- Do not compare counts (eliminated list length >= participant list length).
- Do not count elimination notifications right after entry (entry wait time + grace seconds), because the Respawn for a class change and manual respawns (treated as self-elimination) arrive as eliminations.
- If the design breaks when the last person falls into spectating, you can switch to a `playerLives=0` class (does not fall into spectating).

The caller just calls `CheckEnd`, which has no return value, from "elimination notified" and "left". `CheckEnd` decides the end and passes the result to `End` (type-checked, v44.00).

```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

end_result := enum:
    Cleared
    GameOver
    Aborted

end_check_device := class(creative_device):

    @editable
    EnterGraceSeconds : float = 3.5

    var EnterTime : float = 0.0
    var Participants : []agent = array{}
    var EliminatedAgents : []agent = array{}
    var LastResult : ?end_result = false

    OnBegin<override>()<suspends>:void =
        set EnterTime = GetSimulationElapsedTime()

    # Call from the elimination notification
    OnEliminationNotified(Agent:agent):void =
        if (not EliminatedAgents.Find[Agent]):
            set EliminatedAgents += array{Agent}
        CheckEnd()

    # Call on leave
    OnParticipantLeft(Agent:agent):void =
        set Participants = for (P : Participants, P <> Agent) { P }
        CheckEnd()

    CheckEnd():void =
        if (GetSimulationElapsedTime() - EnterTime < EnterGraceSeconds):
            return
        Alive := for (P : Participants, not EliminatedAgents.Find[P]) { P }
        if (Alive.Length = 0):
            if (Participants.Length > 0):
                End(end_result.GameOver)
            else:
                End(end_result.Aborted)

    End(Result:end_result):void =
        set LastResult = option{Result}
```

### 6. Close reward loopholes
- Count only an end with a win or loss (Cleared / GameOver) as one completed play, and grant nothing on Aborted (this prevents farming low-round rewards by repeatedly entering and leaving).
- For a mid-play leave, give the reward for "the round at the time of leaving", but give nothing for leaving during the pre-start countdown.
- Exclude people who were already granted a reward on a mid-play leave from the end-of-game results to prevent double granting.
- Choose the reward tier as "the tier with the largest MinRound among those whose conditions are met", and do not depend on the order in the editor.

### 7. Race the start countdown against player count changes
- Instead of `Sleep(ReadyTime)`, use a loop that announces the remainder in 1-second steps, and race it against the player-count-changed event. Stop when the count drops below the minimum, and restart from the beginning when it comes back. Always send a notification to clear the display when leaving the race.
- In case waiting completes at the same time as someone enters or leaves, recheck the condition inside `Start()` too.

### 8. Confirm an elimination notification by "the mark of a respawn we caused", not by "wait time"
- A notification that looks like an elimination also arrives on a class change or `Respawn`. If you end when "survivors are 0" at the moment of the notification, you get a false game over.
- "Wait a fixed time and confirm if still down" goes wrong in both directions. On v43.10 a class-change respawn took up to 6.5 s. Conversely, on an island setting where players auto-revive after elimination, they revive during the wait and the elimination is never confirmed.
- Final form: the side that causes the class change or re-spawn puts a "planned respawn" mark (timestamp) just before. When an elimination notification arrives, if there is a mark within the last 3 seconds, wait for the return (up to 20 seconds); otherwise confirm immediately. Give the wait limit some margin (on a poor-connection device the class-swap respawn can take more than 10 seconds).

Keep the marks inside a class. Type-checked, v44.00. `AwaitRespawn` and `ConfirmElimination` are placeholder bodies showing where to implement your own.

```verse
using { /Verse.org/Simulation }

planned_respawn_tracker := class:
    var RespawnMarks<private>:[agent]float = map{}

    # Called by the side that causes the re-spawn, just before Respawn or a class change
    MarkPlannedRespawn(Agent:agent):void =
        if (set RespawnMarks[Agent] = GetSimulationElapsedTime()) {}

    # When an elimination notification is received (call from a suspends context)
    OnEliminationNotified(Agent:agent)<suspends>:void =
        if (Marked := RespawnMarks[Agent], GetSimulationElapsedTime() - Marked <= 3.0):
            Returned := race:
                block:
                    AwaitRespawn(Agent)
                    true
                block:
                    Sleep(20.0)
                    false
            if (not Returned?):
                ConfirmElimination(Agent)
        else:
            ConfirmElimination(Agent)

    AwaitRespawn(Agent:agent)<suspends>:void = Sleep(0.0)   # implement yourself (wait for the return notification)
    ConfirmElimination(Agent:agent):void = {}               # implement yourself (confirm the elimination)
```

### 9. Do not count a "mass elimination" just before a round switch toward the next round
- The elimination notifications of enemies defeated all at once can also be added to the target count of the round after the switch.
- Partition what is counted per round (record a round number or generation number, and ignore enemies and notifications of the previous round; section 1 of [02_SceneGraphDesign/ConcurrencyGuards](../02_SceneGraphDesign/ConcurrencyGuards.md)).

### 10. Do not track downed as state; check it on the spot when needed
- Designs that subscribe to downed events and keep a list go out of sync when a notification is missed. Count players mainly by the "final elimination" notification, and for downed use the form "on round clear, check who is downed on the spot and revive them".
- Removing all events also removes needed processing such as reviving. Before removing, list the processing each event was responsible for.

### 11. Check the settings that produce "notifications that look like eliminations" against the actual values in the level
- With one player left, check that your setup does not chain like this: the round's adjustment logic switches to the "last one" class → the class selector's "respawn player on switch" is on → an elimination notification → the elimination record also deactivates the last player → 0 active players, game over. The grace of about 3.5 seconds right after entry cannot prevent this.
- Read device settings as actual values from the level (section 2 of [Classic device and class designer settings](ClassicDeviceSettingsAndOverride.md)).
- If several components hold "eliminated players" under separate conditions, the counts drift apart. Consolidate the judgement in one place (section 7 of [Managing player state tags and area membership](PlayerStateAndZoneMembership.md)).
- Two respawns on entry (the class change for initialization and a delayed Respawn) arriving as elimination notifications, causing a solo player to get game over right after starting, is the same pattern.

### 12. Do not use Respawn to move survivors. Change the Class Selector's "respawn on switch" and the code's expectation together
- `agent.Respawn` fires the respawn notification, which reaches subscribers as "elimination" or "abort" and spreads into treating players as having left.
- The fix (apply four things together): (1) move survivors with Teleport (through the common movement entry point; if they are sitting in a chair, get them out first → [Player teleport, rotation changes and stasis](TeleportAndStasis.md)), (2) Respawn only people who have no character (section 4), (3) turn the Class Selector's "respawn on switch" OFF on the device side too, (4) remove the code-side "will respawn after this" mark (section 8). **Always change device settings and code as a set.** With only one, people in combat are treated as having left, or a mark for a respawn that never happens remains.
- If you set a mark for a respawn that does not happen, the mark's validity period (for example 20 seconds) puts you in "waiting for respawn", and a real elimination in between is mistaken. Match the mark to the device's actual setting (the real value in the level, as in section 11).
- A design that closes the UI on `OnRespawned` (such as a loading screen) changes when it closes once you reduce Respawn. Make it close by display time, and lengthen the screen by about "spawn wait + 1 second" so the moment of movement does not overlap the end of the screen.

### 13. Device settings for down and respawn
- **Downing even a lone player**: by default `down_but_not_out_device` does not down a player without a teammate. With the "last man standing" mode on, they are downed even without teammates. Showing nothing at start is normal (tried in July 2024).
- **Spawning from a player spawner**: `player_spawner_device.SpawnPlayer(Player)` uses another enabled spawner if this one is unavailable to the player, and skydiving if there is none. What happens when called on a living player depends on the device's `ShouldRespawnAlivePlayers` setting.
- When tried in May 2024, if you chose "fade to black" for the display after respawns are used up, the screen stayed black. Choose it only when you build the return handling yourself.

## Anti-patterns
- Calling `Respawn` on survivors on every entry or location move (it reaches subscribers as elimination or abort).
- Turning only the Class Selector's "respawn on switch" OFF while leaving the code's "planned respawn" mark (or the reverse).
- Treating `TeamMemberSpawnedEvent` as a respawn as is.
- Spreading elimination judgement over several features.
- Trying to bring spectators back with Teleport, or Respawning survivors too.
- Deciding the confirmation of an elimination notification by a fixed wait time (short: a class change is misjudged; long: it never ends on an island with auto-revive).

## Related
- [Player teleport, rotation changes and stasis](TeleportAndStasis.md)
- [Managing player state tags and area membership](PlayerStateAndZoneMembership.md)
- [Classic device and class designer settings](ClassicDeviceSettingsAndOverride.md)
- [02_SceneGraphDesign/ConcurrencyGuards](../02_SceneGraphDesign/ConcurrencyGuards.md)

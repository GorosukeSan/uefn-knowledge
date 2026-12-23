# Elimination, respawn, spectating and end conditions

> Summary: The device events used to detect downed / final elimination / respawn, re-establishing references after a respawn, returning spectators, wipe-out and end detection, and closing reward loopholes. Used in survival-style modes and round-based games. It also covers handling class changes on entry and `Respawn` arriving as an "elimination".
> Applies to: UEFN v44.10 | Confidence: Partially verified (each section carries its own marker; the `Respawn(transform)` overload is a v44.00 digest declaration). Only what concerns the entity on respawn (Problem / Background and the marked lines in sections 3 and 4) was seen on v44.10; the rest is up to v43

## Problem / Background
- `TeamMemberSpawnedEvent` of Team Settings & Inventory also fires on the first spawn and cannot be told apart from a respawn.
- A respawn recreates the character entity, so the camera's TargetEntity and attached children and components remain on the old entity. The `fort_character` stays the same object, and the `EliminatedEvent` subscription kept firing (Partially verified (v44.10, live session, 1 player)). On v43 builds there is a record of the Eliminated subscription made at round start remaining on the old character (the difference in conditions is Unverified).
- A class change on entry (which internally does a Respawn) or a manual respawn arrives as an "elimination", and a solo player got GameOver right after starting.
- Comparing "number eliminated >= number of participants" gives wrong results because a player who left remains in only one of the lists.

## Solution

### 1. Using the events for their purposes
| Judgement | Use | Note |
|---|---|---|
| Downed display | `down_but_not_out_device.AgentDownedEvent` / `AgentRevivedEvent` | Do not make downed alone a game over |
| Final elimination | `team_settings_and_inventory_device.TeamMemberEliminatedEvent` | Fires on the final elimination after the DBNO grace (does not fire on downed) |
| Respawn | The second and later `TeamMemberSpawnedEvent` | The first spawn also arrives |
- Decide once on the player-management side and broadcast it as `eliminated` / `respawned`. Clean up UI, camera, animation and state tags in one place from this notification.
- Build-verified (v43.00). The firing order of this event setup involving DBNO in a live session is Unverified.

### 2. Tell the first spawn apart with your own set, and beware of late subscription
- Keep a set of players who have already spawned once in the same round, and broadcast only the second and later as respawns.
- Unverified: if you find the device by tag (up to 2 s) and only then subscribe to `TeamMemberSpawnedEvent`, you may miss the first spawn that happened before subscribing, and the first/re-spawn judgement may be off by one. Do not make the first-time judgement depend on the spawn event; initialize players as "spawned" at the time of `GetPlayers()`.

### 3. Re-establish subscriptions and references after a respawn
- In `RespawnedEvent`, re-establish the camera's follow target, whatever you attached to the character entity, and that entity's subscriptions on the new entity. If you re-establish a `fort_character` subscription, always `Cancel` the old one so events do not arrive twice. Comparing whether `fort_character` differs from before does not detect the return, because the same value comes back (Partially verified (v44.10, live session)). Check whether `IsActive[]` failed once.
- A new character may not be valid immediately, so obtain it with a finite retry such as up to 10 times at 0.1 s intervals.
- There was a bug where a feature that received the global "respawn notification" mistook it for leaving and sent the player back to another area. Judge membership with each feature's own membership list, and do not remove membership on a respawn notification. Keep a player who was eliminated and respawned in the membership, and do not change the denominator of the wipe-out judgement.

### 4. Bring spectators back with Respawn, not Teleport
- A spectator after elimination has no `fort_character`, and `TeleportTo` / `SetGlobalTransform` have no effect. Use `Agent.Respawn(Position, Rotation)` from `/Fortnite.com/FortPlayerUtilities`. Since v44.00 there is also an overload `Agent.Respawn(RespawnTransform:(/Verse.org/SpatialMath:)transform)`, to which an entity's `GetGlobalTransform()` can be passed as is (v44.00 digest declaration). Calling it on a player who is not eliminated only moved them without replacing the character entity (Partially verified (v44.10, live session, 1 player); Unverified for a spectator).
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

### 8. Confirm an elimination notification by "the mark of a respawn we caused", not by "wait time" (Partially verified (v43.10))
- A notification that looks like an elimination also arrives on a class change or `Respawn`. If you end when "survivors are 0" at the moment of the notification, you get a false game over.
- "Wait 1.5 s / 6 s and confirm if still down" was wrong in both directions. A class-change respawn took up to 6.5 s and was misjudged, and conversely on an island setting where "you auto-revive about 5 s after elimination", the elimination was never confirmed and the game never ended.
- Final form: the side that causes the class change or re-spawn puts a "planned respawn" mark (timestamp) just before. When an elimination notification arrives, if there is a mark within the last 3 seconds, wait for the return (up to 20 seconds); otherwise confirm immediately. Give the wait limit some margin (on a poor-connection device the class-swap respawn took more than 10 seconds).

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

### 9. Do not count a "mass elimination" just before a round switch toward the next round (Partially verified (v43.10))
- The elimination notifications of enemies defeated all at once were also added to the target count of the round after the switch, and rounds jumped ahead, such as 1 → 4.
- Partition what is counted per round (record a round number or generation number, and ignore enemies and notifications of the previous round; section 1 of [02_SceneGraphDesign/ConcurrencyGuards](../02_SceneGraphDesign/ConcurrencyGuards.md)).

### 10. Do not track downed as state; check it on the spot when needed
Build-verified (v43.10). Behaviour in a live session is Unverified.
- Designs that subscribe to downed events and keep a list had many bugs. Count players mainly by the "final elimination" notification, and for downed use the form "on round clear, check who is downed on the spot and revive them".
- Removing all events also removes needed processing such as reviving. Before removing, list the processing each event was responsible for.

### 11. Check the settings that produce "notifications that look like eliminations" against the actual values in the level
Unverified (inferred from code and settings; not reproduced in a live session).
- With one player left, a chain can occur: the round's adjustment logic switches to the "last one" class → the class selector's "respawn player on switch" is on → an elimination notification → the elimination record also deactivates the last player → 0 active players, game over. The grace of about 3.5 seconds right after entry cannot prevent this.
- In past records this setting was "off" and the code assumed so, but in the actual level it was on. Read device settings as actual values from the level, not from records (section 2 of [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)).
- If several components hold "eliminated players" under separate conditions, eliminations during a round are counted by only one of them, causing mismatches such as the leave button not appearing. Consolidate the judgement in one place (section 7 of [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)).
- Two respawns on entry (the class change for initialization and a delayed Respawn) arriving as elimination notifications, causing a solo player to get game over right after starting, is the same pattern. Partially verified (code reading; not observed in a live session).

### 12. Do not use Respawn to move survivors. Change the Class Selector's "respawn on switch" and the code's expectation together (Partially verified (v43.10): code tracing and device settings; not observed in a live session)
- `agent.Respawn` fires the respawn notification, which reaches subscribers as "elimination" or "abort" and spreads into treating players as having left. Because the game kept calling Respawn on every entry even after the spectating mechanism was removed, it ended up "joining the feature gets you eliminated".
- The fix (apply four things together): (1) move survivors with Teleport (through the common movement entry point; if they are sitting in a chair, get them out first → [TeleportAndStasis](TeleportAndStasis.md)), (2) Respawn only people who have no character (section 4), (3) turn the Class Selector's "respawn on switch" OFF on the device side too, (4) remove the code-side "will respawn after this" mark (section 8). **Always change device settings and code as a set.** With only one, people in combat are treated as having left, or a mark for a respawn that never happens remains.
- If you set a mark for a respawn that does not happen, the mark's validity period (for example 20 seconds) puts you in "waiting for respawn", the movement on entry waits up to 8 seconds, and a real elimination in between is mistaken. Match the mark to the device's actual setting (the real value in the level, as in section 11).
- A design that closes the UI on `OnRespawned` (such as a loading screen) changes when it closes once you reduce Respawn. Make it close by display time, and lengthen the screen by about "spawn wait + 1 second" so the moment of movement does not overlap the end of the screen.

### 13. `Respawn` called right after an elimination may not appear at the given position (Unverified)
- There are reports that calling `Agent.Respawn(Position, Rotation)` the moment a player is eliminated put them at a spawn pad or elsewhere instead of the given position. Wait `Sleep(0.0)` or about 0.1 seconds before calling.
- The same with devices only: there is a report that inserting one step, elimination manager → trigger (0.01 s delay) → player spawner, worked.

### 14. Device settings for down and respawn
- **Downing even a lone player**: by default `down_but_not_out_device` does not down a player without a teammate. With the "last man standing" mode on, they are downed even without teammates. Showing nothing at start is normal (Unverified).
- **Spawning from a player spawner**: `player_spawner_device.SpawnPlayer(Player)` uses another enabled spawner if this one is unavailable to the player, and skydiving if there is none. What happens when called on a living player depends on the device's `ShouldRespawnAlivePlayers` setting (description in the v44.00 digest).
- If you choose "fade to black" for the display after respawns are used up, the screen stays black. Choose it only when you build the return handling yourself (Unverified).

## Anti-patterns
- Calling `Respawn` on survivors on every entry or location move (it reaches subscribers as elimination or abort).
- Turning only the Class Selector's "respawn on switch" OFF while leaving the code's "planned respawn" mark (or the reverse).
- Treating `TeamMemberSpawnedEvent` as a respawn as is.
- Spreading elimination judgement over several features (there was a case where the judgement was split between feature A and a separate survival feature, and a final eliminated player who left stayed in the count).
- Trying to bring spectators back with Teleport, or Respawning survivors too.
- Deciding the confirmation of an elimination notification by a fixed wait time (short: a class change is misjudged; long: it never ends on an island with auto-revive).

## Related
- [TeleportAndStasis](TeleportAndStasis.md)
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [02_SceneGraphDesign/ConcurrencyGuards](../02_SceneGraphDesign/ConcurrencyGuards.md)

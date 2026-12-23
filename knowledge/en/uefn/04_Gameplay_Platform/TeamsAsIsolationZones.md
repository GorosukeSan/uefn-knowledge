# Using teams as places and isolation units

> Summary: How to reserve teams in number bands to isolate players per zone. Use it when combining with team-limited sound, sequence and damage settings.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- `team` is `<unique><epic_internal>` and cannot be `@editable` (digest).
- The team number shown in UEFN (1-based) and the index of `GetTeams()` (0-based) get mixed up.
- Numbers beyond the island setting's team count cannot be used.
- If you "remember the original team and return to it", the return destination splits when assumptions break (the round changes midway, another feature also changes the team).

## Solution

### 1. Manage indexes as constants in number bands by purpose
- Example: 0–9 shared (zone A, etc.), 10–19 one per zone B. Gather the constants in one file.
- Increase the island setting's team count first.
- Make zone placement IDs and teams one-to-one, and do not implicitly mix an unregistered zone into an existing team.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Teams }

team_index_default<public>:int = 0
team_index_zone_base<public>:int = 10

# This is <decides>, so the caller puts it in an if condition and handles failure (AddToTeam is <transacts><decides>)
MoveToTeam<public>(Playspace:fort_playspace, Agent:agent, Index:int)<transacts><decides>:void =
    Teams := Playspace.GetTeamCollection().GetTeams()
    Team := Teams[Index]
    Playspace.GetTeamCollection().AddToTeam[Agent, Team]

# Caller: decide the team from the zone's number band and move the player
zone_team_component<public> := class<final_super>(component):
    EnterZone(Agent:agent, ZoneNumber:int):void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            if (MoveToTeam[Playspace, Agent, team_index_zone_base + ZoneNumber]) {}
            else:
                Print("Could not move the team (there may not be enough teams)")
```

### 2. The return destination is always fixed (a default team)
- When returning from a team you moved the player into, return to the fixed default team index, not to the "original team".

### 3. Isolate by combining with team-based features
- Playing a sequence with "Instigator's Team" and moving participants into a dedicated team lets only those participants hear the song (→ [SequenceAndAudioDevices](SequenceAndAudioDevices.md)).
- If you do not set Team Attitude, they may be treated as allies of NPCs.

### 4. Use player_counter_device to pick up team changes in Verse (Unverified: the open/close flow is up to the build; the counter settings are Partially verified (v43.10, live session))
- As of v43.10, Verse has no event that tells you a team changed. To pick up a team change made by Fortnite's standard debug features and the like, place a `player_counter_device` for each team you want to watch and receive "started counting / stopped counting".
- **Set "count registered players" to Intersection.** With Union it counted every registered person regardless of team, and it also reacted to people on team 0 at every start. Intersection (registered and in the target team) worked as intended. Register participants from Verse.
- To use a team index, the island setting's team count must be at least that number. Place a team-settings device for each number band and change only the number and name (compare against an existing device with `ListClassicDeviceOptions` and check that the other settings are the same).
- If you need to return to the original team, periodically remember the number while the player is in a team you are not counting (use the default team if there is none).

### 5. Moving teams removes custom items from the inventory (Partially verified (v43.10, live session; the log timestamps matched to the millisecond and the restore logic worked))
- On an island that switches teams by number band with `fort_team_collection.AddToTeam` on entering, leaving, and entering or leaving zones, an "items were re-handed out" log appeared in the same millisecond as the switch. A `TeleportTo` to another area alone does not remove them.
- Presumed cause: the Team Settings & Inventory device's "behavior on acquire = clear all" took effect on team change even with "grant on respawn" set to No. The device description reads as "effective only when grant on respawn is Yes", so the specification has not been checked (Unverified).
- Impact: a paid consumable item is overwritten by periodic saving as "0 after it disappeared", and is effectively lost. The countermeasure is a guard that **saves before moving the team and restores after moving**. Log when a restore succeeds, to check that it is working.
- A path that moves the team directly with `AddToTeam` does not pass through your own "assign team function", so the "before team change" notification emitted from that function does not fire. Saving the inventory before the move was not possible. If you centralize the team-change notification in one place, check that no path moves teams directly.
- If you send a stop addressed to the previous team (the camera or song stop notification) after moving a participant to another team, the player is already out of the device's "send only to the sender's team" target and it does not stop → [SequenceAndAudioDevices](SequenceAndAudioDevices.md), item 7.

### 6. To put a party that came together on the same team, use `GetLocalParty` (v44.00 digest declaration; behaviour Unverified)
- `Player.GetLocalParty()` of `/UnrealEngine.com/Social` returns the party as `agent_group_interface(party_member_info)`. It is separate from the team (`GetTeamCollection()`), and a solo player is also in a party of their own.
- Members are `GetMemberMap()`, and joining and leaving are `AddMemberEvent` / `RemoveMemberEvent`. Look at the members before assigning to a zone or team and put them in the same number.

### 7. Look up per-team devices by array order (behaviour Unverified)
- Line up per-team teleporters and the like in an `@editable` array in team order and take them by the index of the player's team. No branch per team is needed.
- Element 0 of the array is the displayed team 1. It fails for a team with no element, so decide what to do then in the caller's `if`.

(type-checked, v44.00)

```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }

(Items:[]t where t:type).GetElementByTeam<public>(Agent:agent, Playspace:fort_playspace)<decides><transacts>:t =
    TeamCollection := Playspace.GetTeamCollection()
    Team := TeamCollection.GetTeam[Agent]
    Index := TeamCollection.GetTeams().Find[Team]
    Items[Index]

team_teleport_device := class(creative_device):

    @editable
    Teleporters : []teleporter_device = array{}

    @editable
    Button : button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        PressSubscription := Button.InteractedWithEvent.Subscribe(SendToTeamTeleporter)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    # Sends whoever presses the button to their team's teleporter
    SendToTeamTeleporter(Agent:agent):void =
        if (Teleporter := Teleporters.GetElementByTeam[Agent, GetPlayspace()]):
            Teleporter.Teleport(Agent)
        else:
            Print("No teleporter for this team")
```

## Anti-patterns
- Using the displayed number directly as `GetTeams()[N]`.
- Using a large index without increasing the island setting's team count.
- Recording the original team and returning to it.

## Related
- [SequenceAndAudioDevices](SequenceAndAudioDevices.md)
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [SaveDataOperations](SaveDataOperations.md)

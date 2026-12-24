# team_settings_and_inventory_device

> Summary: Handles one team: it tells you about eliminations, spawns and running out of respawns, and can make the team win the round.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when the rule is about a team rather than a player, such as shared lives, a room for one team, or "the first team to meet the condition wins". The team is chosen with *Team* in the editor, so place one device per team.

To move players between teams, use [class_and_team_selector_device](../class_and_team_selector_device/README.md) or [fort_team_collection](../fort_team_collection/README.md). To end the round with "this player's team wins", `EndRound(Agent)` of [round_settings_device](../round_settings_device/README.md) also works.

## How to use it
This example counts the shared lives of the red team and ends the round with a win for blue when they run out.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shared_lives_device := class(creative_device):

    # Device whose Team is red
    @editable
    RedTeam:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    # Device whose Team is blue
    @editable
    BlueTeam:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    @editable
    RedLives:int = 10

    OnBegin<override>()<suspends>:void =
        var LivesLeft:int = RedLives
        loop:
            RedTeam.TeamMemberEliminatedEvent.Await()
            set LivesLeft -= 1
            if (LivesLeft <= 0):
                break
        BlueTeam.EndRound()
```

`EndRound` makes the device's own team the winner. Call it on the device of the team that should win, not the one that lost.

### Checking team members
Use `IsOnTeam` to check one player and `GetTeamMembers` to act on all of them. When you check "has the whole team reached the goal", first make sure the team is not empty. A `for` over an empty array never fails, so a team with nobody in it would pass.

### Respawning at a chosen place
`RespawnAtPlayerSpawner(Player)` picks a suitable spawner by team, priority and enemy proximity. Pass an array of spawners as the second argument to choose among them. If no spawner is valid, the player respawns from a skydive, so prepare a usable spawner for every team if players must start on the ground. What happens to a living player depends on *Respawn Alive Players*.

### Temporary teams
`AllowTemporaryTeamMemberInvitations` decides whether members can invite others with an emote: `true` allows it, `false` prevents it, and unset follows the island settings. `RemoveTemporaryMemberFromTeam` returns an invited player to the original team.

## Behavior and notes
- `TeamMemberSpawnedEvent` also arrives for the first spawn. To count only respawns, remember who has already spawned.
- `TeamOutOfRespawnsEvent` needs a limit on the number of spawns. Set *Spawn Limit* in the editor, counting the first spawn as well.
- `TeamMemberEliminatedEvent` does not arrive when a player is downed, only when they are finally eliminated ([which event to use](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)).

## Declaration
```verse
# Provides team and inventory configurations that go beyond the choices the My Island settings provide.
# Can also be used to customize individual devices and create variations in team setup.
team_settings_and_inventory_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an enemy of *Team* is eliminated by a team member.
    # Sends the `agent` team member who eliminated the enemy.
    EnemyEliminatedEvent<public>:listenable(agent) = external {}

    # Signaled when a member of *Team* is eliminated.
    # Sends the `agent` that was eliminated.
    TeamMemberEliminatedEvent<public>:listenable(agent) = external {}

    # Signaled when a member of *Team* is spawned.Sends the `agent` that has spawned.
    TeamMemberSpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when *Team* runs out of respawns.
    TeamOutOfRespawnsEvent<public>:listenable(tuple()) = external {}

    # Ends the round and *Team* wins the round.
    EndRound<public>():void = external {}

    # Is true if `Agent` is on *Team*.
    IsOnTeam<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently of the team defined by this device.
    GetTeamMembers<public>()<reads>:[]agent = external {}

    # Removes the `agent` from its Temporary Team.
    # Decides based on whether the `agent` was on a Temporary Team.
    # This will return them to the team they were on before they joined a Temporary Team
    RemoveTemporaryMemberFromTeam<public>(Agent:agent):void = external {}

    # Returns all temporary team members for this Device's Team Setting Value back to their original Teams.
    # If the device is configured to All, then this function will remove all Temporary Team members from any Temporary Team they are on, returning them to their original team.
    RemoveTemporaryMembersFromTeam<public>():void = external {}

    # Spawn `Player` from the most appropriate `player_spawner_device` available (team match, highest priority, enemy proximity, etc).
    # Uses the device's `Should Respawn Alive Players` setting to control behavior when called on an alive player.
    # If no valid spawner is found, the player will respawn from skydive.
    RespawnAtPlayerSpawner<public>(Player:player):void = external {}

    # Spawn `Player` from the most appropriate `player_spawner_device`, selected from the provided `SpawnerGroup` array.
    # Uses the device's `Should Respawn Alive Players` setting to control behavior when called on an alive player.
    # If no valid spawner is found, the player will respawn from skydive.
    RespawnAtPlayerSpawner<public>(Player:player, SpawnerGroup:[]player_spawner_device):void = external {}

    # This variable maps to the 'Dynamic Team Emotes' user option.
    # Modifying this value does not affect the state of any existing Temporary Team member.
    # If a player is currently on a Temporary Team, they will maintain access to the leave team emote regardless of this value.
    # Available values:
    # * If this option is unset, use the global setting configured in Island Settings
    # * If this is set to TRUE, it allows members of this team to Emote and invite other players to their team.
    # * If this is set to FALSE, it prevents members of this team from using an Emote to invite other players to this team.
    var AllowTemporaryTeamMemberInvitations<public>:?logic = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `EnemyEliminatedEvent` | `listenable(agent)` | Arrives when a team member eliminates an enemy. Sends the team member. |
| `TeamMemberEliminatedEvent` | `listenable(agent)` | Arrives when a team member is eliminated. Sends the eliminated player. |
| `TeamMemberSpawnedEvent` | `listenable(agent)` | Arrives when a team member spawns. Sends the player. |
| `TeamOutOfRespawnsEvent` | `listenable(tuple())` | Arrives when the team runs out of respawns. |
| `AllowTemporaryTeamMemberInvitations` | `?logic` | Whether members can invite others with an emote. Unset follows the island settings. Changing it does not affect players already on a temporary team. |

## Functions
| Function | Description |
| --- | --- |
| `EndRound` | Ends the round with this team as the winner. |
| `IsOnTeam` | Succeeds if the player is on this team. |
| `GetTeamMembers` | Returns the current team members. |
| `RespawnAtPlayerSpawner` | Spawns the player at a suitable spawner, optionally chosen from an array. |
| `RemoveTemporaryMemberFromTeam` | Returns a player to the team they were on before joining a temporary team. |
| `RemoveTemporaryMembersFromTeam` | Returns all temporary members of this team. With *Team* set to All, it covers every team. |

## Related
- [Eliminations, respawns and end conditions](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)

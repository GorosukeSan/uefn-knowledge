# team_settings_and_inventory_device

> Summary: Provides team and inventory configurations that go beyond the choices the My Island settings provide. Can also be used to customize individual devices and create variations in team setup.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EnemyEliminatedEvent` | `EnemyEliminatedEvent<public>:listenable(agent) = external {}` | Signaled when an enemy of *Team* is eliminated by a team member. Sends the `agent` team member who eliminated the enemy. |
| `TeamMemberEliminatedEvent` | `TeamMemberEliminatedEvent<public>:listenable(agent) = external {}` | Signaled when a member of *Team* is eliminated. Sends the `agent` that was eliminated. |
| `TeamMemberSpawnedEvent` | `TeamMemberSpawnedEvent<public>:listenable(agent) = external {}` | Signaled when a member of *Team* is spawned.Sends the `agent` that has spawned. |
| `TeamOutOfRespawnsEvent` | `TeamOutOfRespawnsEvent<public>:listenable(tuple()) = external {}` | Signaled when *Team* runs out of respawns. |
| `AllowTemporaryTeamMemberInvitations` | `var AllowTemporaryTeamMemberInvitations<public>:?logic = external {}` | This variable maps to the 'Dynamic Team Emotes' user option. Modifying this value does not affect the state of any existing Temporary Team member. If a player i |

## Functions
| Function | Description (digest) |
| --- | --- |
| `EndRound` | Ends the round and *Team* wins the round. |
| [IsOnTeam](IsOnTeam.md) | Is true if `Agent` is on *Team*. |
| [GetTeamMembers](GetTeamMembers.md) | Returns an array of agents that are currently of the team defined by this device. |
| `RemoveTemporaryMemberFromTeam` | Removes the `agent` from its Temporary Team. Decides based on whether the `agent` was on a Temporary Team. This will return them to the team they were on before they joined a Temporary Team |
| `RemoveTemporaryMembersFromTeam` | Returns all temporary team members for this Device's Team Setting Value back to their original Teams. If the device is configured to All, then this function will remove all Temporary Team members from any Temporary Team they are on, returning them to their original team. |
| [RespawnAtPlayerSpawner](RespawnAtPlayerSpawner.md) | Spawn `Player` from the most appropriate `player_spawner_device` available (team match, highest priority, enemy proximit |

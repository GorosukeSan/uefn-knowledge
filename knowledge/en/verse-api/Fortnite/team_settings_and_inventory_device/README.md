# team_settings_and_inventory_device

> Summary: Provides team and inventory configurations that go beyond the choices the My Island settings provide. Can also be used to customize individual devices and create variations in team setup.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Provides team and inventory configurations that go beyond the choices the My Island settings provide.
# Can also be used to customize individual devices and create variations in team setup.
team_settings_and_inventory_device<public> := class<concrete><final>(creative_device_base):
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
| [EndRound](EndRound.md) | Ends the round and *Team* wins the round. |
| [IsOnTeam](IsOnTeam.md) | Is true if `Agent` is on *Team*. |
| [GetTeamMembers](GetTeamMembers.md) | Returns an array of agents that are currently of the team defined by this device. |
| [RemoveTemporaryMemberFromTeam](RemoveTemporaryMemberFromTeam.md) | Removes the `agent` from its Temporary Team. Decides based on whether the `agent` was on a Temporary Team. This will ret |
| [RemoveTemporaryMembersFromTeam](RemoveTemporaryMembersFromTeam.md) | Returns all temporary team members for this Device's Team Setting Value back to their original Teams. If the device is c |
| [RespawnAtPlayerSpawner](RespawnAtPlayerSpawner.md) | Spawn `Player` from the most appropriate `player_spawner_device` available (team match, highest priority, enemy proximit |

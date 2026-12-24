# team_settings_and_inventory_device

> 要約: My Island 設定では足りないチームとインベントリの構成を提供するデバイス。敵撃破、チームメンバーの撃破・スポーン、リスポーン切れなどのイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EnemyEliminatedEvent` | `EnemyEliminatedEvent<public>:listenable(agent) = external {}` | *Team* のメンバーが敵を脱落させたときに通知する。敵を脱落させたチームメンバーの `agent` を送る。 |
| `TeamMemberEliminatedEvent` | `TeamMemberEliminatedEvent<public>:listenable(agent) = external {}` | *Team* のメンバーが脱落したときに通知する。脱落した `agent` を送る。 |
| `TeamMemberSpawnedEvent` | `TeamMemberSpawnedEvent<public>:listenable(agent) = external {}` | *Team* のメンバーが出現したときに通知する。出現した `agent` を送る。 |
| `TeamOutOfRespawnsEvent` | `TeamOutOfRespawnsEvent<public>:listenable(tuple()) = external {}` | *Team* のリスポーンがなくなったときに通知する。 |
| `AllowTemporaryTeamMemberInvitations` | `var AllowTemporaryTeamMemberInvitations<public>:?logic = external {}` | この変数はユーザーオプション 'Dynamic Team Emotes' に対応する。値を変えても、既存の一時チームメンバーの状態には影響しない。一時チームにいるプレイヤーは、この値に関係なくチーム離脱のエモートを引き続き使える。取り得る値は、未設定なら Island Settings の全体設定を使い、TRUE ならこのチームのメンバーはエモートで他のプレイヤーを自分のチームに招待でき、FALSE ならこのチームのメンバーはエモートで他のプレイヤーをこのチームに招待できない。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `EndRound` | ラウンドを終了し、*Team* をラウンドの勝者にする。 |
| [IsOnTeam](IsOnTeam.md) | `Agent` が *Team* に所属していれば成功する。失敗することがある（`<decides>`）。 |
| [GetTeamMembers](GetTeamMembers.md) | このデバイスで定義されたチームに現在所属しているエージェントの配列を返す。 |
| `RemoveTemporaryMemberFromTeam` | `agent` を一時チームから外し、一時チームに入る前に所属していたチームへ戻す。 |
| `RemoveTemporaryMembersFromTeam` | このデバイスの Team Setting Value に対応する一時チームのメンバー全員を、元のチームへ戻す。デバイスが All に設定されている場合は、すべての一時チームのメンバーを元のチームへ戻す。 |
| [RespawnAtPlayerSpawner](RespawnAtPlayerSpawner.md) | 条件（チーム一致、優先度、敵との距離など）に最も合う `player_spawner_device` から `Player` をスポーンさせる。生存中のプレイヤーに対する挙動は *Should Respawn Alive Players* 設定に従う。`SpawnerGroup` でスポナーを指定するオーバーロードもある。 |

# team_settings_and_inventory_device

> 要約: 1つのチームを受け持ち、そのチームの撃破・出現・リスポーン切れを知らせ、ラウンドの勝ちも決められるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
チームの残機、チームだけが入れる部屋、「先に条件を満たしたチームの勝ち」のように、人ではなくチームで判定したいときに使います。どのチームを受け持つかはエディタの「チーム」（*Team*）で決めるので、チームの数だけ置きます。

人のチームを変えるのは[class_and_team_selector_device](../class_and_team_selector_device/README.md)か[fort_team_collection](../fort_team_collection/README.md)です。ラウンドを「この人のチームの勝ち」で終わらせたいなら、[round_settings_device](../round_settings_device/README.md)の`EndRound(Agent)`も使えます。

## 使い方
次の例は、赤チームの残機を数え、尽きたら青チームの勝ちでラウンドを終わらせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shared_lives_device := class(creative_device):

    # Team を赤にしたデバイス
    @editable
    RedTeam:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    # Team を青にしたデバイス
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

`EndRound`は、そのデバイスのチームを勝者にします。負けた側ではなく、勝たせたい側のデバイスで呼ぶのがポイントです。

### チームの人を調べる
その人が味方かどうかは`IsOnTeam`、全員に何かをするなら`GetTeamMembers`です。「チーム全員がゴールしたか」を調べるときは、先に人数が0でないことを確かめてください。空の配列を`for`で回すと一度も失敗しないので、無人のチームが条件を満たしてしまいます。

### 決まった場所から出し直す
`RespawnAtPlayerSpawner(Player)`は、チームや優先度、敵との近さから合うスポナーを選んで出します。2つ目の引数にスポナーの配列を渡すと、その中から選びます。合うスポナーが無いと空からの降下になるので、必ず地上に出したい島では、使えるスポナーをチームの数だけ用意します。生きている人に呼んだときの動きは、「生存しているプレイヤーをリスポーン」（*Respawn Alive Players*）の設定で決まります。

### 一時的なチーム
エモートでほかのチームへ誘えるようにするかは、`AllowTemporaryTeamMemberInvitations`で決めます。`true`で許可、`false`で禁止、空なら島の設定に従います。誘われて移った人は、`RemoveTemporaryMemberFromTeam`で元のチームへ戻します。

## 動きと注意点
- `TeamMemberSpawnedEvent`は、最初の出現でも届きます。リスポーンだけを数えたいときは、一度出た人を覚えておきます。
- `TeamOutOfRespawnsEvent`は、出られる回数に上限があるときのイベントです。エディタの「スポーン上限」（*Spawn Limit*）に、最初の1回も含めた回数を入れておきます。
- `TeamMemberEliminatedEvent`は、ダウンした時点では届かず、最後まで倒されたときに届きます（[イベントの使い分け](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)）。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EnemyEliminatedEvent` | `listenable(agent)` | チームの誰かが敵を倒したときに届く。倒した人を渡す。 |
| `TeamMemberEliminatedEvent` | `listenable(agent)` | チームの誰かが倒されたときに届く。倒された人を渡す。 |
| `TeamMemberSpawnedEvent` | `listenable(agent)` | チームの誰かが出現したときに届く。その人を渡す。 |
| `TeamOutOfRespawnsEvent` | `listenable(tuple())` | チームのリスポーンが尽きたときに届く。 |
| `AllowTemporaryTeamMemberInvitations` | `?logic` | エモートでチームへ誘えるか。空なら島の設定に従う。変えても、すでに移っている人には影響しない。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `EndRound` | このチームの勝ちでラウンドを終わらせる。 |
| `IsOnTeam` | その人がこのチームなら成功する。 |
| `GetTeamMembers` | 今チームにいる人の配列を返す。 |
| `RespawnAtPlayerSpawner` | 合うスポナーから出す。候補のスポナーを配列で渡す形もある。 |
| `RemoveTemporaryMemberFromTeam` | 1人を、一時的なチームに入る前のチームへ戻す。 |
| `RemoveTemporaryMembersFromTeam` | このチームに一時的にいる人を全員戻す。*Team*がAllなら、全チームの分を戻す。 |

## 関連
- [撃破・リスポーン・観戦と終了判定](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
- [全員の到着でラウンドを終わらせる（learn.gorosuke.net）](https://learn.gorosuke.net/device/progress/round-end/)

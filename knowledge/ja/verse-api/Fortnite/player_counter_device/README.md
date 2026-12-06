# player_counter_device

> 要約: 範囲内などで数えたプレイヤーの数を目標と比べ、結果を出すデバイス。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to track and react to how many players are in a particular area, and optionally display that information in game.
player_counter_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CountSucceedsEvent` | `CountSucceedsEvent<public>:listenable(tuple()) = external {}` | Signaled when the player count matches *Target Player Count*. The frequency of evaluation against *Target Player Count* can be controlled through the device set |
| `CountFailsEvent` | `CountFailsEvent<public>:listenable(tuple()) = external {}` | Signaled when the player count does not match *Target Player Count*. The frequency of evaluation against *Target Player Count* can be controlled through the dev |
| `CountedEvent` | `CountedEvent<public>:listenable(agent) = external {}` | Signaled when a valid player enters the zone and is counted. The frequency of evaluation against the *Target Player Count* can be controlled through the device |
| `RemovedEvent` | `RemovedEvent<public>:listenable(agent) = external {}` | Signaled when a player is no longer counted by this device, such as when they leave the zone, leave the game, or are assigned to a different `team` or class. Se |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets *Target Player Count* to the default value defined in the device settings. If *Target Player Count* was previousl |
| [IncrementTargetCount](IncrementTargetCount.md) | Increments *Target Player Count* by `1`. Immediately triggers a new comparison. |
| [DecrementTargetCount](DecrementTargetCount.md) | Decrements *Target Player Count* by `1`. Immediately triggers a new comparison. |
| [CompareToTarget](CompareToTarget.md) | Triggers an evaluation of the current count vs *Target Player Count*, signaling `CountSucceedsEvent` or `CountFailsEvent |
| [TransmitForAllCounted](TransmitForAllCounted.md) | Triggers `CountedEvent` for all `agent`s currently being counted. |
| [Register](Register.md) | Adds the player to the registered player list. *Track Registered Players* determines how registered players are counted. |
| [Unregister](Unregister.md) | Removes the player from the registered player list. *Track Registered Players* determines how registered players are cou |
| [UnregisterAll](UnregisterAll.md) | Clears all players from the list of registered players. *Track Registered Players* determines how registered players are |
| [ShowInfoPanel](ShowInfoPanel.md) | Show this device in the world as an info panel showing Current + Required player counts. |
| [HideInfoPanel](HideInfoPanel.md) | Hide this device info panel from the world. |
| [IsShowingInfoPanel](IsShowingInfoPanel.md) | Returns whether this device is represented in the world as an info panel showing Current + Required player counts. |
| [SetTargetCount](SetTargetCount.md) | Sets the number of players required for this counter to succeed. Immediately triggers a new comparison. |
| [GetTargetCount](GetTargetCount.md) | Returns the number of players required for this counter to succeed. |
| [GetCount](GetCount.md) | Returns the number of players currently counted by this device |
| [IsPassingTest](IsPassingTest.md) | Is true if the device is currently succeeding in its comparison. |
| [IsCounted](IsCounted.md) | Is true if `Agent` is currently counted by this device. |
| [GetCountedAgents](GetCountedAgents.md) | Returns an array of agents that are currently counted by the device. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの数・目標・判定・情報パネル` → `count=1 target=2 passing=false panel=true counted=1`

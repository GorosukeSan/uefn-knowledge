# player_counter_device

> 要約: 範囲内などで数えたプレイヤーの数を目標と比べ、結果を出すデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to track and react to how many players are in a particular area, and optionally display that information in game.
player_counter_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the player count matches *Target Player Count*. The frequency of evaluation against *Target Player Count* can be controlled through the device settings.
    CountSucceedsEvent<public>:listenable(tuple()) = external {}

    # Signaled when the player count does not match *Target Player Count*. The frequency of evaluation against *Target Player Count* can be controlled through the device settings.
    CountFailsEvent<public>:listenable(tuple()) = external {}

    # Signaled when a valid player enters the zone and is counted. The frequency of evaluation against the *Target Player Count* can be controlled through the device settings.
    # Sends the `agent` that is now being counted.
    CountedEvent<public>:listenable(agent) = external {}

    # Signaled when a player is no longer counted by this device, such as when they leave the zone, leave the game, or are assigned to a different `team` or class.
    # Sends the `agent` that is no longer being counted.
    RemovedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets *Target Player Count* to the default value defined in the device settings. If *Target Player Count* was previously incremented or decremented, this reset immediately triggers a new comparison.
    (/Fortnite.com/Devices/player_counter_device:)Reset<public>():void = external {}

    # Increments *Target Player Count* by `1`. Immediately triggers a new comparison.
    IncrementTargetCount<public>():void = external {}

    # Decrements *Target Player Count* by `1`. Immediately triggers a new comparison.
    DecrementTargetCount<public>():void = external {}

    # Triggers an evaluation of the current count vs *Target Player Count*, signaling `CountSucceedsEvent` or `CountFailsEvent` based on the evaluation result.
    CompareToTarget<public>():void = external {}

    # Triggers `CountedEvent` for all `agent`s currently being counted.
    TransmitForAllCounted<public>():void = external {}

    # Adds the player to the registered player list.
    # *Track Registered Players* determines how registered players are counted.
    Register<public>(Agent:agent):void = external {}

    # Removes the player from the registered player list.
    # *Track Registered Players* determines how registered players are counted.
    Unregister<public>(Agent:agent):void = external {}

    # Clears all players from the list of registered players.
    # *Track Registered Players* determines how registered players are counted.
    UnregisterAll<public>():void = external {}

    # Show this device in the world as an info panel showing Current + Required player counts.
    ShowInfoPanel<public>():void = external {}

    # Hide this device info panel from the world.
    HideInfoPanel<public>():void = external {}

    # Returns whether this device is represented in the world as an info panel showing Current + Required player counts.
    IsShowingInfoPanel<public>()<transacts><decides>:void = external {}

    # Sets the number of players required for this counter to succeed. Immediately triggers a new comparison.
    SetTargetCount<public>(Count:int):void = external {}

    # Returns the number of players required for this counter to succeed.
    GetTargetCount<public>()<transacts>:int = external {}

    # Returns the number of players currently counted by this device
    GetCount<public>()<transacts>:int = external {}

    # Is true if the device is currently succeeding in its comparison.
    IsPassingTest<public>()<transacts><decides>:void = external {}

    # Is true if `Agent` is currently counted by this device.
    IsCounted<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently counted by the device.
    GetCountedAgents<public>()<reads>:[]agent = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CountSucceedsEvent` | `CountSucceedsEvent<public>:listenable(tuple()) = external {}` | プレイヤー数が*Target Player Count*と一致したときに通知する。*Target Player Count*と照らし合わせる頻度は、deviceの設定で制御できる。 |
| `CountFailsEvent` | `CountFailsEvent<public>:listenable(tuple()) = external {}` | プレイヤー数が*Target Player Count*と一致しないときに通知する。*Target Player Count*と照らし合わせる頻度は、deviceの設定で制御できる。 |
| `CountedEvent` | `CountedEvent<public>:listenable(agent) = external {}` | 有効なプレイヤーがゾーンに入って数えられたときに通知する。*Target Player Count*と照らし合わせる頻度は、deviceの設定で制御できる。新しく数えられた`agent`を送る。 |
| `RemovedEvent` | `RemovedEvent<public>:listenable(agent) = external {}` | プレイヤーがこのdeviceに数えられなくなったとき（ゾーンから出る、ゲームを抜ける、別の`team`やクラスに割り当てられるなど）に通知する。数えられなくなった`agent`を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | デバイスを有効にする。 |
| [Disable](Disable.md) | デバイスを無効にする（無効中は数えない）。 |
| [Reset](Reset.md) | Reset を呼んでも、数えている人数と IsCounted は変わらない。 |
| [IncrementTargetCount](IncrementTargetCount.md) | 目標人数を 1 増やす。 |
| [DecrementTargetCount](DecrementTargetCount.md) | 目標人数を 1 減らす。 |
| [CompareToTarget](CompareToTarget.md) | 今の人数を目標と比べて CountSucceedsEvent か CountFailsEvent を出す。 |
| [TransmitForAllCounted](TransmitForAllCounted.md) | 数えている agent ごとに CountedEvent を出し直す。 |
| [Register](Register.md) | agent を数に入れる。別々の人を 1 回ずつ Register しても CountedEvent は出ない。同じ人を 2 回続けて Register すると、数は 1 のまま CountedEvent が 1 回出た。 |
| [Unregister](Unregister.md) | agent を数から外す（RemovedEvent が出る）。 |
| [UnregisterAll](UnregisterAll.md) | 全員を数から外す。 |
| [ShowInfoPanel](ShowInfoPanel.md) | 情報パネルを出す。 |
| [HideInfoPanel](HideInfoPanel.md) | 情報パネルを隠す。 |
| [IsShowingInfoPanel](IsShowingInfoPanel.md) | 情報パネルを出していれば成功する。 |
| [SetTargetCount](SetTargetCount.md) | 目標人数を設定する。 |
| [GetTargetCount](GetTargetCount.md) | 目標人数を返す。 |
| [GetCount](GetCount.md) | 今数えている人数を返す。 |
| [IsPassingTest](IsPassingTest.md) | 今の人数が目標の条件を満たしていれば成功する。 |
| [IsCounted](IsCounted.md) | agent が数に入っていれば成功する。 |
| [GetCountedAgents](GetCountedAgents.md) | 数えている agent の一覧を返す。 |

## 実機での挙動
- v44.00: `置いたままの数・目標・判定・情報パネル` → `count=1 target=2 passing=false panel=true counted=1`
<!-- CHK:BEGIN -->

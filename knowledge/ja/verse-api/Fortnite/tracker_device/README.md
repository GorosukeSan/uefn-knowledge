# tracker_device

> 要約: agent ごとの目標（数を数える課題）を作って HUD に出すデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Allows creation and HUD tracking of custom objectives for `agent`s to complete.
tracker_device<public> := class<concrete><final>(creative_device_base):
    # Resets the progress for `Agent` (and any `agent`s sharing progress).
    (/Fortnite.com/Devices/tracker_device:)Reset<public>(Agent:agent):void = external {}

    # Signaled when the tracked value reaches `GetTarget` for an `agent`.
    # Sends the `agent` that reached `GetTarget` for their tracked value.
    CompleteEvent<public>:listenable(agent) = external {}

    # Assigns the device to `Agent` (and any `agent`s sharing progress).
    Assign<public>(Agent:agent):void = external {}

    # Assigns this device to all valid `agent`s.
    AssignToAll<public>():void = external {}

    # Removes this device from `Agent` (and any `agent`s sharing progress).
    Remove<public>(Agent:agent):void = external {}

    # Removes this device from all valid `agent`s.
    RemoveFromAll<public>():void = external {}

    # The objective immediately completes.
    Complete<public>(Agent:agent):void = external {}

    # Increases the tracked value by *Amount to Change on Received Signal* for `Agent`.
    Increment<public>(Agent:agent):void = external {}

    # Decrease the tracked value by *Amount to Change on Received Signal* for `Agent`.
    Decrement<public>(Agent:agent):void = external {}

    # Increases the target value for `Agent` by 1.
    IncreaseTargetValue<public>(Agent:agent):void = external {}

    # Decreases the target value for `Agent` by 1.
    DecreaseTargetValue<public>(Agent:agent):void = external {}

    # Saves tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
    Save<public>(Agent:agent):void = external {}

    # Loads tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
    Load<public>(Agent:agent):void = external {}

    # Loads tracked progress for all valid `agent`s. Only valid if *Use Persistence* is set to *Use*.
    LoadForAll<public>():void = external {}

    # Clears tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
    ClearPersistence<public>(Agent:agent):void = external {}

    # Sets a description for the `tracker_device`, which is displayed if *Show on HUD* is enabled.
    # `Text` has a 64 character limit.
    SetDescriptionText<public>(Text:message):void = external {}

    # Sets the target value that must be achieved in order for `CompleteEvent` to trigger.
    # Clamped to `0 <= TargetValue <= 10000`.
    SetTarget<public>(TargetValue:int):void = external {}

    # Returns the target value that must be achieved in order for `CompleteEvent` to trigger.
    # Clamped to `0 <= GetTarget <= 10000`.
    GetTarget<public>()<transacts>:int = external {}

    # Sets the current tracked value for the device for all active players.
    SetValue<public>(Value:int):void = external {}

    # Sets the current tracked value for the device for the Team at the `TeamIndex`.
    # If *Sharing* is set to *Individual*, this will set the value for all team members.
    # If *Sharing* is set to *All*, this will set the value for all players.
    SetValue<public>(TeamIndex:int, Value:int):void = external {}

    # Sets the current tracked value for the device for a specific 'Agent'.
    # If *Sharing* is set to *Team*, this will set the value for their team.
    # If *Sharing* is set to *All*, this will set the value for everyone.
    SetValue<public>(Agent:agent, Value:int):void = external {}

    # Returns the current total tracked value for all players.
    GetValue<public>()<transacts>:int = external {}

    # Returns the current total tracked value for the team at `TeamIndex`.
    GetValue<public>(TeamIndex:int)<transacts>:int = external {}

    # Returns the current tracked value for `Agent`.
    GetValue<public>(Agent:agent)<transacts>:int = external {}

    # Sets the title for the `tracker_device`, which is displayed if *Show on HUD* is enabled.
    # `Text` has a 32 character limit.
    SetTitleText<public>(Text:message):void = external {}

    # Is true if `Agent` currently has the tracker active.
    IsActive<public>(Agent:agent)<transacts><decides>:void = external {}

    # Is true if `Agent` has reached the *TargetValue* for the tracker.
    HasReachedTarget<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that currently have this tracker active.
    GetActiveAgents<public>()<reads>:[]agent = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CompleteEvent` | `CompleteEvent<public>:listenable(agent) = external {}` | ある `agent` の追跡値が `GetTarget` に達したときに通知する。追跡値が `GetTarget` に達した `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Reset](Reset.md) | agent の値を初期値に戻す。 |
| [Assign](Assign.md) | agent にこのトラッカーを割り当てる。 |
| [AssignToAll](AssignToAll.md) | 全員にこのトラッカーを割り当てる。 |
| [Remove](Remove.md) | agent からこのトラッカーを外す。 |
| [RemoveFromAll](RemoveFromAll.md) | 全員からこのトラッカーを外す。 |
| [Complete](Complete.md) | CompleteEvent を出し、agent の割り当てを外す。値は変わらず、HasReachedTarget も成功にならない。 |
| [Increment](Increment.md) | agent の値を 1 増やす。 |
| [Decrement](Decrement.md) | agent の値を 1 減らす。 |
| [IncreaseTargetValue](IncreaseTargetValue.md) | agent の目標値を 1 増やす。 |
| [DecreaseTargetValue](DecreaseTargetValue.md) | agent の目標値を 1 減らす。 |
| [Save](Save.md) | `Agent` の追跡中の進捗を保存する。 |
| [Load](Load.md) | `Agent` の追跡中の進捗を読み込む。 |
| [LoadForAll](LoadForAll.md) | 有効なすべての `agent` の追跡中の進捗を読み込む。 |
| [ClearPersistence](ClearPersistence.md) | `Agent` の追跡中の進捗を消去する。 |
| `SetDescriptionText` | HUD に出す説明を変える。 |
| [SetTarget](SetTarget.md) | 目標の値を設定する。 |
| [GetTarget](GetTarget.md) | 目標の値を返す。 |
| [SetValue](SetValue.md) | 今の値を設定する（全体・チーム番号・agent ごとの 3 種類）。 |
| [GetValue](GetValue.md) | 今の値を返す（全体・チーム番号・agent）。 |
| `SetTitleText` | HUD に出す題名を変える。 |
| [IsActive](IsActive.md) | agent に割り当て中なら成功する。 |
| [HasReachedTarget](HasReachedTarget.md) | agent の値が目標に届いていれば成功する。 |
| [GetActiveAgents](GetActiveAgents.md) | 割り当て中の agent の一覧を返す。 |

## 実機での挙動
- v44.00: `置いたままの GetTarget / GetValue() / GetActiveAgents` → `target=10 value=0 active=1`
<!-- CHK:BEGIN -->

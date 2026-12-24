# tracker_device

> 要約: 「薬草を3つ集める」のような目標を人ごとに割り当て、進み具合をHUDに出し、達成を知らせるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
クエストや課題のように、数を集めると終わる目標に使います。数の管理と画面の表示を1台がまとめて受け持つので、自分でUIを作る必要がありません。タイトルと説明は1台に1組なので、内容の違うクエストはその数だけ置きます。

勝敗やスコアボードに使う数なら、[stat_creator_device](../stat_creator_device/README.md)か[score_manager_device](../score_manager_device/README.md)を選びます。全員で1つの「今やること」を順に出したいときは、UIで作る[目標の表示](../../../uefn/06_Samples/ObjectiveHud.md)もあります。

## 使い方
目標と文を決める、`Assign`で渡す、`Increment`で進める、`CompleteEvent`で報酬を渡す、という順です。次の例は、倒した数を数える、何度でも受けられる依頼です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hunt_request_device := class(creative_device):

    @editable
    AcceptButton:button_device = button_device{}

    @editable
    EliminationManager:elimination_manager_device = elimination_manager_device{}

    # 「トラッキングする統計データ」は「イベント」、
    # 「ゲーム開始時に割り当て」と「途中参加時に割り当て」はオフにしておく
    @editable
    Tracker:tracker_device = tracker_device{}

    @editable
    Reward:item_granter_device = item_granter_device{}

    @editable
    TargetCount:int = 5

    TitleText<localizes>:message = "見張りの依頼"
    DescriptionText<localizes>:message = "森の敵を倒そう"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Tracker.SetTarget(TargetCount)
        Tracker.SetTitleText(TitleText)
        Tracker.SetDescriptionText(DescriptionText)
        set Subscriptions = array:
            AcceptButton.InteractedWithEvent.Subscribe(OnAccepted)
            EliminationManager.EliminationEvent.Subscribe(OnEliminated)
            Tracker.CompleteEvent.Subscribe(OnCompleted)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnAccepted(Agent:agent):void =
        # 進行中に押し直しても、数を戻さない
        if (not Tracker.IsActive[Agent]):
            Tracker.Reset(Agent)
            Tracker.Assign(Agent)

    OnEliminated(MaybeEliminator:?agent):void =
        if (Eliminator := MaybeEliminator?):
            Tracker.Increment(Eliminator)

    OnCompleted(Agent:agent):void =
        Reward.GrantItem(Agent)
```

`Assign`していない人に`Increment`を呼んでも、数は増えません。依頼を受けていない人が敵を倒したときの分岐を、自分で書かなくて済むわけです。

目標に届くと`CompleteEvent`が1回届き、割り当ては自動で外れます。このとき数は目標のまま残るので、もう一度受けてもらうには、`Assign`の前に`Reset`で0に戻します。1回きりの依頼にするなら、`Reset`の代わりに`HasReachedTarget`で達成済みかを調べて、渡さないようにします。

### 外す・割り当て直す
`Remove`で外しても、数は消えません。`Assign`し直すと続きから始まります。別のトラッカーに切り替えるときは、`Remove`のあと`Sleep(0.0)`を挟んでから次を`Assign`すると、二重に表示されるのを防げます。

### 数がそろう前に達成させる
`Complete`を呼ぶと、`CompleteEvent`が届いて割り当てが外れます。ただし数は途中のままで、`HasReachedTarget`も成功しません（v44.00）。外れるのは渡した1人だけで、ほかの人の割り当ては残りました。後から「達成した人」を調べたい場合は、`CompleteEvent`を受けた時点で自分で記録しておきます。

### 数を直接入れる・チームで読む
1回で5つ進めるような場面では、`GetValue(Agent)`で読んだ数に足して`SetValue`で入れます。`SetValue`と`GetValue`には、全員・チーム番号・`agent`の3つの形があります。

チーム番号の形では、番号の始まりに気をつけてください。v44.00では、1つ目のチームの人に入れた値は`GetValue(1)`で返り、`GetValue(0)`は`0`でした。

`agent`の形でも、「共有」（*Sharing*）を「チーム」にしていればチーム全員、「すべて」なら全員の値が変わります。

### 次に来たときまで残す
`Save`、`Load`、`LoadForAll`、`ClearPersistence`は、「持続データを使用」（*Use Persistence*）をオンにしたデバイスだけで働きます。

## 動きと注意点
- 置いたままの設定では、`Assign`を呼ぶ前から全員に割り当て済みでした（v44.00）。依頼として渡したいときは、エディタの「ゲーム開始時に割り当て」（*Assign on Game Start*）と「途中参加時に割り当て」（*Assign When Joining in Progress*）をオフにしておきます。
- 「トラッキングする統計データ」（*Stat to Track*）のデフォルトは「撃破」です。上の例のように`Increment`で数えるときは、「イベント」（*Events*）に変えておかないと、1回の撃破がデバイスの分とコードの分で二重に入ります。
- `Increment`と`Decrement`で変わる量は、エディタの「イベント時に変化させる量」（*Amount to Change on Event*）で決まり、デフォルトは1です。値が0のときに`Decrement`を呼んでも、0のままでした（v44.00）。
- `SetTarget`に渡せるのは0〜10000で、範囲の外は丸められます。0は「すぐ達成」ではなく、いつまでも達成にならない設定です。
- タイトルは32文字、説明は64文字までで、「HUDに表示」（*Show on HUD*）が「なし」以外のときに出ます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CompleteEvent` | `listenable(agent)` | 値が目標に届いたとき、または`Complete`を呼んだときに届く。その人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Assign` | 1人に割り当てる（進み具合を共有している人にも）。 |
| `AssignToAll` | 全員に割り当てる。 |
| `Remove` | 1人から外す。数は残る。 |
| `RemoveFromAll` | 全員から外す。数は残る。 |
| `Reset` | 1人の数を初めの値に戻す（共有している人も）。 |
| `Increment` | 設定した変化量だけ数を増やす。 |
| `Decrement` | 設定した変化量だけ数を減らす。 |
| `SetValue` | 今の数を入れる。全員・チーム番号・`agent`の3つの形がある。 |
| `GetValue` | 今の数を返す。引数なしは全員の合計で、チーム番号と`agent`の形もある。 |
| `SetTarget` | 目標の数を設定する（0〜10000。0なら達成にならない）。 |
| `GetTarget` | 目標の数を返す。 |
| `IncreaseTargetValue` | その人の目標を1増やす。 |
| `DecreaseTargetValue` | その人の目標を1減らす。 |
| `Complete` | 数に関係なく、その場で達成にする。 |
| `HasReachedTarget` | 数が目標に届いていれば成功する。 |
| `IsActive` | 割り当て中なら成功する。 |
| `GetActiveAgents` | 割り当て中の人の配列を返す。 |
| `SetTitleText` | HUDに出すタイトルを設定する（32文字まで）。 |
| `SetDescriptionText` | HUDに出す説明を設定する（64文字まで）。 |
| `Save` | 1人の進み具合を保存する。 |
| `Load` | 1人の進み具合を読み込む。 |
| `LoadForAll` | 全員の進み具合を読み込む。 |
| `ClearPersistence` | 1人の保存した進み具合を消す。 |

## 関連
- [今やることを1行で出し、終わったら次へ進む](../../../uefn/06_Samples/ObjectiveHud.md)
- [トラッカーの設定と表示（learn.gorosuke.net）](https://learn.gorosuke.net/device/reward/tracker/)

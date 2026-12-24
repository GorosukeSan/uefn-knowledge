# race_checkpoint_device

> 要約: レースのコースを作る通過点です。[race_manager_device](../race_manager_device/README.md)と組み合わせて使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
レースの開始やゴールは`race_manager_device`が扱い、こちらは「この地点を通ったか」「次に目指すのはここか」を受け持ちます。チェックポイントの場所で演出を出したり、近道を作ったりするときにVerseからつなぎます。

倒れたときの復帰地点を作るなら、レースの順番を持たないこのデバイスより、[復帰地点のサンプル](../../../uefn/06_Samples/CheckpointRespawn.md)の方が合います。

## 使い方
通る順番は、「チェックポイント番号」（*Checkpoint Number*）で決めます。置いた順ではないので、コースに沿って番号を振っておきます。

次の例は、近道に入った人の「次の目標」を、出口の先にあるチェックポイントへ進めます。この処理が無い場合、近道をした人は、飛ばした地点まで戻る必要があります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

race_shortcut_device := class(creative_device):

    # 近道の入口
    @editable
    ShortcutTrigger:trigger_device = trigger_device{}

    # 近道の出口より先にある、最初のチェックポイント
    @editable
    NextCheckpoint:race_checkpoint_device = race_checkpoint_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{ShortcutTrigger.TriggeredEvent.Subscribe(OnShortcut)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnShortcut(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            NextCheckpoint.SetAsCurrentCheckpoint(Agent)
```

`SetAsCurrentCheckpoint`が効くのは、その人がまだ通っていないチェックポイントだけです。先へ進めることはできても、通り過ぎた地点へ戻すことはできません。まだレースが始まっていないときに呼ぶと、レースが始まります。

### 3つのイベントの違い
| イベント | 届くとき |
| --- | --- |
| `CheckpointBecomesCurrentForTheFirstTimeEvent` | 誰か1人が、初めてここを目標にしたとき |
| `CheckpointBecomesCurrentEvent` | それぞれの人が、ここを目標にしたとき |
| `CheckpointCompletedEvent` | それぞれの人が、ここを通ったとき |

先頭の人に合わせて1回だけ橋を下ろすなら最初の物、その人だけに矢印を見せるなら2つ目、通過の音を鳴らすなら3つ目を使います。

## 宣言
```verse
# Used in tandem with `race_manager_device` to define the route players must traverse.
race_checkpoint_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this checkpoint becomes the next checkpoint that `agent`s need to pass for the first time.
    # Sends the first `agent` who is now targeting this checkpoint.
    CheckpointBecomesCurrentForTheFirstTimeEvent<public>:listenable(agent) = external {}

    # Signaled when this checkpoint becomes the current checkpoint for `agent`.
    # Sends the `agent` who is now targeting this checkpoint.
    CheckpointBecomesCurrentEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` passes this checkpoint.
    # Sends the `agent` that passed this checkpoint.
    CheckpointCompletedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets this checkpoint as the current checkpoint for `Agent`. This only functions if `Agent` has not already passed this checkpoint.
    SetAsCurrentCheckpoint<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CheckpointBecomesCurrentForTheFirstTimeEvent` | `listenable(agent)` | 初めて誰かの次の目標になったときに届く。その人を渡す。 |
| `CheckpointBecomesCurrentEvent` | `listenable(agent)` | 次の目標がここになった人を渡す。 |
| `CheckpointCompletedEvent` | `listenable(agent)` | ここを通った人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `SetAsCurrentCheckpoint` | その人の次の目標をここにする。まだ通っていない場合だけ効く。 |

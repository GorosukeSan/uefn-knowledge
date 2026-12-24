# trigger_device

> 要約: 人が踏んだとき、またはコードから鳴らしたときに、つないだ相手へ合図を送るデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
使い道は2つあります。1つは、床の罠やゴールのように、通っただけで反応させたい所のセンサーです。

もう1つは、Verseとエディタの設定をつなぐ中継役です。Verseから`Trigger(Agent)`を呼ぶと、エディタで「トリガーされた時」につないだ扉や音がまとめて動きます。演出を足すときにコードを書き直さずに済み、Verseに関数が無い機能も動かせます（[イベントのつなぎ方](../../../uefn/04_Gameplay_Platform/DeviceEventBindingPatterns.md)）。

範囲の中に誰がいるかを知りたい場合は、[volume_device](../volume_device/README.md)を使います。トリガーが知らせるのは「鳴った」という瞬間だけです。

## 使い方
`TriggeredEvent`をサブスクライブして、鳴ったときの処理を書きます。届くのは`agent`ではなく`?agent`です。コードから引数なしの`Trigger()`で鳴らした場合は「誰が」が無いので、中身が空になります。

次の例は、30秒ごとに自動で鳴り、誰かが踏んだときにも鳴る警報です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

alarm_device := class(creative_device):

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    @editable
    IntervalSeconds:float = 30.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{AlarmTrigger.TriggeredEvent.Subscribe(OnAlarm)}
        loop:
            Sleep(IntervalSeconds)
            # 誰のきっかけでもないので、引数なしで鳴らす
            AlarmTrigger.Trigger()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnAlarm(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Print("誰かが踏んで鳴った")
        else:
            Print("時間で鳴った")
```

鳴らし方が2通りでも、受ける関数は1つで済みます。人によって処理が変わる所だけ、`MaybeAgent?`で取り出して分けています。

アイテムを渡す、得点を入れるといった「誰に」が要る相手へつなぐなら、コードからも`Trigger(Agent)`で鳴らします。`Trigger()`だと、受け取った側は誰に渡せばいいか分かりません。

### 遅らせる・間を空ける
`SetTransmitDelay`は、鳴ってから合図を送るまでの秒数です。Verseの`TriggeredEvent`も同じように遅れて届くので、時間差の罠に`Sleep`は要りません。`SetResetDelay`は、一度鳴ってから次に鳴れるようになるまでの秒数です。

### 回数を限る
`SetMaxTriggerCount`で回数を決めておくと、使い切った後は反応しません。ラウンドごとに1回だけ動く罠なら、上限を1にして、ラウンドの始めに`Reset()`を呼びます。

## 動きと注意点
有効・無効、回数、遅延の関数は、親の[trigger_base_device](../trigger_base_device/README.md)にあります。

- 無効の間に`Trigger()`を呼んでも、`TriggeredEvent`は届きませんでした。`Enable`した後は届いています（v43.12）。鳴らないときは、無効のままになっていないかを先に見てください。
- 上限を2にして3回鳴らすと、届いたのは2回でした。`Reset()`の後は残りが2回に戻り、また鳴らせました（v44.00）。digestのコメントには「残りが`0`に戻る」とありますが、このときの残りは`0`ではなく、上限と同じ2でした。
- 上限に設定できるのは20までで、`0`は無制限です。
- サブスクライブは、`if`の条件のような失敗コンテキストの外で行います。条件が失敗すると、サブスクライブも取り消されます（[サブスクライブの寿命](../../../uefn/01_VerseLanguage/SubscriptionLifecycle.md)）。

## 宣言
```verse
# Used to relay events to other linked devices.
trigger_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when an `agent` triggers this device.
    # Sends the `agent` that used this device. Returns `false` if no `agent` triggered the action (ex: it was triggered through code).
    TriggeredEvent<public>:listenable(?agent) = external {}

    # Triggers this device with `Agent` being passed as the `agent` that triggered the action. Use an `agent` reference when this device is setup to require one (for instance, you want to trigger the device only with a particular `agent`.
    Trigger<public>(Agent:agent):void = external {}

    # Triggers this device, causing it to activate its `TriggeredEvent` event.
    Trigger<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TriggeredEvent` | `listenable(?agent)` | 鳴ったときに届く。鳴らした人を渡し、人がいなければ空（`false`）。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Trigger` | このデバイスを鳴らす。`Agent`を渡すと、その人が鳴らしたことになる。 |

## 関連
- [タイムを測って自己ベストを残す](../../../uefn/06_Samples/TimeAttack.md)
- [踏んだら打ち上げるジャンプ台](../../../uefn/06_Samples/JumpPad.md)
- [トリガーの中継と遅延（learn.gorosuke.net）](https://learn.gorosuke.net/device/signal/trigger/)

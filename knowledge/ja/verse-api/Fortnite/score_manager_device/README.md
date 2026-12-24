# score_manager_device

> 要約: プレイヤーのスコアに点を入れるデバイスです。入れる点数は、呼ぶたびにVerseから変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
点数を島の標準のスコアとして扱いたいときに使います。コンボの回数や所持コインのように、ゲームの中だけで使う数字なら、Verseの`[player]int`のmapで持つ方が自由に増減できます（[プレイヤーごとの得点を画面に出す](../../../uefn/06_Samples/ScoreHud.md)）。

## 使い方
点を入れる手順は2段です。`SetScoreAward`で「次に入れる点」を決め、`Activate(Agent)`でその人のスコアに足します。`SetScoreAward`を呼んだだけでは、誰のスコアも変わりません。

次の例は、的ごとに違う点数を入れます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

score_target := class<concrete>:

    @editable
    Trigger:trigger_device = trigger_device{}

    @editable
    ScoreManager:score_manager_device = score_manager_device{}

    @editable
    Points:int = 10

    Setup():cancelable =
        Trigger.TriggeredEvent.Subscribe(OnHit)

    OnHit(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            GivePoints(Agent)

    # 次に入れる点は共有なので、設定と加算を続けて行う
    GivePoints(Agent:agent):void =
        ScoreManager.SetScoreAward(Points)
        ScoreManager.Activate(Agent)

target_range_device := class(creative_device):

    @editable
    Targets:[]score_target = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = for (Target : Targets):
            Target.Setup()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
```

次に入れる点はデバイスに1つしかなく、全員で共有しています。そのため`GivePoints`の中で、設定と`Activate`を続けて書いています。間に`Sleep`などの待ちを挟むと、ほかの人の点数に書き換わることがあります。

的ごとに点数を持たせたクラスを作ったのは、トリガーのイベントが「どの的か」を教えてくれないからです。

## 動きと注意点
- 点数を変えるなら`SetScoreAward`がオススメです。digestでは`Increment`と`Decrement`が「次に入れる点を1増やす・減らす」関数とされています。v44.00で5点に設定してから`Increment(Agent)`や`Decrement(Agent)`を呼んだときは、`GetScoreAward()`は5のままで、入った点も5点でした。
- `Reset(Agent)`を呼ぶと、5に変えていた「次に入れる点」が最初の1に戻りました。その人のスコアは10のままでした（v44.00）。
- `Disable(Agent)`の後に`Activate(Agent)`を呼んでも、点は入りませんでした（v44.00）。
- `SetToAgentScore(Agent)`は、次に入れる点を、その人の今のスコアと同じにします。スコアが10の人で呼ぶと、次に入れる点が10になりました（v44.00）。「今のスコアを倍にする」ボーナスなら、続けて同じ人に`Activate`します。
- *Activating Team*で特定のチームを選んでいるときは、`Agent`を渡す形で呼びます。渡した人のチームを見て、動かしてよいかが決まります。

## 宣言
```verse
# Used to manipulate scores using in-experience triggers. If *Activating Team* is set to a specific team, then you should use the `agent` overloads of each function. The `agent`'s team will be used to determine if that `agent` is allowed to affect the state of the device.
score_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the this device reaches its maximum number of triggers as defined by *Times Can Trigger*.
    # Sends the `agent` who last triggered the device.
    MaxTriggersEvent<public>:listenable(agent) = external {}

    # Signaled when the this device awards points to an `agent`.
    # Sends the `agent` who received the points.
    ScoreOutputEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>(Agent:agent):void = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>(Agent:agent):void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets this device to its original state.
    (/Fortnite.com/Devices/score_manager_device:)Reset<public>(Agent:agent):void = external {}

    # Resets this device to its original state.
    (/Fortnite.com/Devices/score_manager_device:)Reset<public>():void = external {}

    # Grant points to `Agent`.
    Activate<public>(Agent:agent):void = external {}

    # Grants points.
    Activate<public>():void = external {}

    # Increments the score quantity to be awarded by the next activation by `1`.
    Increment<public>(Agent:agent):void = external {}

    # Increments the score quantity to be awarded by the next activation by `1`.
    Increment<public>():void = external {}

    # Decrements the score quantity to be awarded by the next activation by `1`.
    Decrement<public>(Agent:agent):void = external {}

    # Decrements the score quantity to be awarded by the next activation by `1`.
    Decrement<public>():void = external {}

    # Sets the score to be awarded by the next activation to `Value`.
    SetScoreAward<public>(Value:int):void = external {}

    # Returns the score to be awarded by the next activation.
    GetScoreAward<public>()<transacts>:int = external {}

    # Sets the score to be awarded by the next activation to `Agent`'s current score.
    SetToAgentScore<public>(Agent:agent):void = external {}

    # Returns the current score for `Agent`.
    GetCurrentScore<public>(Agent:agent)<transacts>:int = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `MaxTriggersEvent` | `listenable(agent)` | *Times Can Trigger*の回数に達したときに届く。最後に動かした人を渡す。 |
| `ScoreOutputEvent` | `listenable(agent)` | 点を入れたときに届く。受け取った人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 使えるようにする。 |
| `Disable` | 使えないようにする。 |
| `Reset` | デバイスを元の状態に戻す。プレイヤーのスコアは変わらない。 |
| `Activate` | 決めておいた点をスコアに足す。 |
| `Increment` | 次に入れる点を1増やす（digestの説明）。 |
| `Decrement` | 次に入れる点を1減らす（digestの説明）。 |
| `SetScoreAward` | 次に入れる点を設定する。 |
| `GetScoreAward` | 次に入れる点を返す。 |
| `SetToAgentScore` | 次に入れる点を、`Agent`の今のスコアにする。 |
| `GetCurrentScore` | `Agent`の今のスコアを返す。 |

## 関連
- [先に決めた点を取った人の勝ちにする](../../../uefn/06_Samples/RoundScore.md)
- [コンボの得点を加算する（learn.gorosuke.net）](https://learn.gorosuke.net/device/reward/score/)

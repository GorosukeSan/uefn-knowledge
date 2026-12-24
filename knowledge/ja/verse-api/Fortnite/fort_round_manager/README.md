# fort_round_manager

> 要約: ラウンドの始まりと終わりを知らせ、今が何ラウンド目かを教えてくれる型です。Scene Graphのcomponentでラウンド制のゲームを作るときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使いどころ
componentの中で`Entity.GetFortRoundManager[]`として受け取ります。取れないことがある関数なので、`if`の中で使います。

componentの`OnBeginSimulation`は、ラウンドの始まりとそろっているとは限りません。ラウンドごとにやり直したい処理は、ここに登録しておくと合図が来ます。

## 使い方
次の例は、ラウンドの間だけ罠を動かし続け、ラウンドが進むほど間隔を短くします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ラウンドが進むほど、短い間隔で罠を動かす
round_trap_component<public> := class<final_super>(component):
    @editable
    TrapTrigger:?trigger_device = false

    @editable
    FirstInterval:float = 10.0

    @editable
    ShortestInterval:float = 2.0

    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions = array{Manager.SubscribeRoundStarted(OnRoundStarted)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    # ラウンドが終わると、このループも自動で止まる
    OnRoundStarted()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[], Trap := TrapTrigger?):
            Interval := Max(FirstInterval - 2.0 * (Manager.RoundNumber - 1), ShortestInterval)
            loop:
                Sleep(Interval)
                Trap.Trigger()
```

`SubscribeRoundStarted`に渡す関数は`<suspends>`を付けられるので、`Sleep`やループをそのまま書けます。ラウンドが終わると、動いている途中でも止められます。自分で止める合図を用意しなくて済むのが便利な所です。

`RoundNumber`は、呼ばれた時点で新しい番号になっています。最初のラウンドが1なので、1を引いて使っています。

## 動きと注意点
### 途中で登録してもすぐ呼ばれる
ラウンドの最中に`SubscribeRoundStarted`すると、次のラウンドを待たずに、その場で1回呼ばれます。始まりを取りこぼす心配はありませんが、「今すぐ動かした後に登録もする」と書くと2回動きます。最初の1回も登録に任せましょう。

### 終わりの片付け
途中で止められた関数の、止まった所より後ろの行は実行されません。必ずやりたい片付けは、その関数の`defer`に書くか、`SubscribeRoundEnded`に登録した関数へ書きます。`SubscribeRoundEnded`の方は`<suspends>`を付けられないので、待つ処理は`spawn`します。

### ラウンド番号が0になるとき
`RoundNumber`は最初のラウンドの前が0で、ラウンドの合間は前の番号のままです。ゲーム全体が終わるときに0へ戻ります。最後の結果に「何ラウンド目まで進んだか」を出すなら、ラウンドの終わりに自分の変数へ控えておきます。

## 宣言
```verse
# This interface is implemented by the round manager living on the simulation entity.
fort_round_manager<native><public> := interface<epic_internal>:
    # Subscribed callbacks will be invoked in two scenarios:
    #  - When a new Fortnite round starts
    #  - If a round is ongoing, your callback will be invoked immediately
    # Upon the round ending, all callbacks will be canceled
    SubscribeRoundStarted<public>(Callback:type {_()<suspends>:void}):cancelable

    # Subscribed callbacks will be invoked when a Fortnite round ends
    SubscribeRoundEnded<public>(Callback:type {_():void}):cancelable

    # The current round number.
    #  - Starts at 0 before the first round begins.
    #   - Increments by 1 when a round starts, the value is already updated
    #  when SubscribeRoundStarted callbacks are invoked.
    #   - Retains its value between rounds - it is not reset when a round ends.
    #  - Resets to 0 when the game ends (after the final RoundEndEvent fires
    #   and before the EndGameEvent fires).
    var RoundNumber<public>:int
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `RoundNumber` | 今のラウンド番号。最初のラウンドが1で、始まる前とゲーム終了後は0。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SubscribeRoundStarted` | ラウンドが始まるたびに呼ぶ関数を登録する。ラウンドの最中ならすぐ1回呼ばれる。 |
| `SubscribeRoundEnded` | ラウンドが終わるたびに呼ぶ関数を登録する。 |

## 関連
- [参加とラウンドの流れ](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
- [ラウンドの得点のサンプル](../../../uefn/06_Samples/RoundScore.md)

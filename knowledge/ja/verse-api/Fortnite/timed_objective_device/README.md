# timed_objective_device

> 要約: 爆弾の設置と解除のように、始めたタイマーを止められるか、間に合わずに完了するかを争う目標を作るデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
攻める側が起動し、守る側が止めに行くゲームに使います。誰が始めて誰が止めたかがイベントで届くのが、ただ時間を計る[timer_device](../timer_device/README.md)との違いです。壊すことが目標なら[objective_device](../objective_device/README.md)を使います。

## 使い方
終わり方は2つで、止められると`EndedEvent`、時間まで進むか`Complete`を呼ぶと`CompletedEvent`が届きます。次の例は、完了したら始めた人のチームの勝ち、止められたら止めた人のチームの勝ちにします。

置いたままでは、どのチームも始められ、どのチームも止められます。攻める側が自分で止めて勝つことがないように、エディタの「起動チームフィルタ」（*Start Team Filter*）を攻める側、「停止チームフィルタ」（*Stop Team Filter*）を守る側のチームにしておきます。完了までの長さは「時間」（*Time*）で、デフォルトは10秒です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

bomb_round_device := class(creative_device):

    @editable
    Bomb:timed_objective_device = timed_objective_device{}

    @editable
    RoundSettings:round_settings_device = round_settings_device{}

    OnBegin<override>()<suspends>:void =
        # 先に起きたほうで決着する
        Winner := race:
            Bomb.CompletedEvent.Await()
            Bomb.EndedEvent.Await()
        RoundSettings.EndRound(Winner)
```

どちらのイベントも人を渡しますが、意味が違います。`CompletedEvent`は始めた人（`Complete`で完了させたときは、その人）、`EndedEvent`は止めた人です。始める側と止める側を設定で分けてあれば、どちらも勝った側の人なので、そのまま`EndRound`へ渡せます。

プレイヤーに触らせずに進めたいときは、`Begin`、`Pause`、`Resume`、`End`、`Complete`を呼びます。どれも`agent`が必要で、その人が操作したものとして扱われます。`Enable`と`Disable`も1人ずつなので、見学の人などに触らせたくない場合は、その人ごとに`Disable`を呼びます。

## 動きと注意点
- デフォルトの設定では、`Begin`、`Pause`、`Resume`、`Complete`を呼ぶと、対応するイベントが1回ずつ届きました（v44.00）。
- 初めからやり直すには、`End`で止めてから`Restart`を呼びます。このとき、`BeganEvent`と`RestartedEvent`の両方が届きます。進行中に`Restart`を呼んでも、残り時間は戻りません。一時停止中に呼んでも、動き出しません。どちらの場合も、イベントは届きません（v44.10）。
- 完了した後にどうなるかは、エディタの「タイマー終了時のアクション」（*Completion Behavior*）で決まります。デフォルトの「無効化」では、`Enable(Agent)`を呼ぶまで`Begin`が効きません。「リセット」ならそのまま`Begin`で始められ、「再起動」なら自動でもう一度始まります（v44.10）。

## 宣言
```verse
# Configures game modes where players can start or stop timers to advance gameplay objectives, such as Attack/Defend Bomb objectives.
timed_objective_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the objective begins.
    # Sends the `agent` that started the timer.
    BeganEvent<public>:listenable(agent) = external {}

    # Signaled when the objective ends.
    # Sends the `agent` that stopped the timer.
    EndedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is paused.
    # Sends the `agent` that paused the timer.
    PausedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is resumed.
    # Sends the `agent` that resumed the timer.
    ResumedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is restarted.
    # Sends the `agent` that restarted the timer.
    RestartedEvent<public>:listenable(agent) = external {}

    # Signaled when the objective is completed.
    # Sends the `agent` that started the timer or completed the timer by calling `Complete`.
    CompletedEvent<public>:listenable(agent) = external {}

    # Enables the objective for `Agent`.
    Enable<public>(Agent:agent):void = external {}

    # Disables the objective for `Agent`.
    Disable<public>(Agent:agent):void = external {}

    # Makes this device visible.
    Show<public>():void = external {}

    # Makes this device invisible.
    Hide<public>():void = external {}

    # Starts the objective with `Agent` acting as the user the interacted this device.
    Begin<public>(Agent:agent):void = external {}

    # Ends the objective with `Agent` acting as the user the interacted this device.
    End<public>(Agent:agent):void = external {}

    # Pauses the objective with `Agent` acting as the user the interacted this device.
    Pause<public>(Agent:agent):void = external {}

    # Resumes the objective with `Agent` acting as the user the interacted this device.
    Resume<public>(Agent:agent):void = external {}

    # Restarts the objective with `Agent` acting as the user the interacted this device.
    Restart<public>(Agent:agent):void = external {}

    # Completes the objective with `Agent` acting as the user the interacted this device.
    Complete<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BeganEvent` | `listenable(agent)` | 始まったときに届く。始めた人を渡す。 |
| `EndedEvent` | `listenable(agent)` | 止められて終わったときに届く。止めた人を渡す。 |
| `PausedEvent` | `listenable(agent)` | 一時停止したときに届く。止めた人を渡す。 |
| `ResumedEvent` | `listenable(agent)` | 再開したときに届く。再開した人を渡す。 |
| `RestartedEvent` | `listenable(agent)` | 止まっている状態から、やり直したときに届く。やり直した人を渡す。 |
| `CompletedEvent` | `listenable(agent)` | 完了したときに届く。始めた人か、`Complete`で完了させた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Begin` | その人が操作したものとして始める。 |
| `End` | その人が操作したものとして止める。 |
| `Pause` | 一時停止する。 |
| `Resume` | 一時停止から再開する。 |
| `Restart` | 止まっている状態から、やり直す。 |
| `Complete` | すぐに完了させる。 |
| `Enable` | その人が使えるようにする。 |
| `Disable` | その人が使えないようにする。 |
| `Show` | 見えるようにする。 |
| `Hide` | 見えないようにする。 |

## 関連
- [ラウンドを終わらせるround_settings_device](../round_settings_device/README.md)
- [壊す・守る対象のobjective_device](../objective_device/README.md)

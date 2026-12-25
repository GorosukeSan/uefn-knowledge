# race_manager_device

> 要約: コースに並べたチェックポイントをまとめて、レースの開始・周回・ゴールを管理するデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
決まった順に通過点を回るレースに使います。順番や周回はデバイスが数えるので、Verseに書くのは「いつ始めるか」と「ゴールした人をどう扱うか」です。

スタートとゴールの2点の間のタイムだけを測るなら、トリガー2つで足ります（[タイムアタックのサンプル](../../../uefn/06_Samples/TimeAttack.md)）。

## 使い方
通過点には[race_checkpoint_device](../race_checkpoint_device/README.md)を並べます。次の例は、ボタンでレースを始め、着順を記録して1位に賞品を渡し、全員がゴールするか、制限時間が来たら終わらせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

race_host_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    RaceManager:race_manager_device = race_manager_device{}

    @editable
    WinnerGranter:item_granter_device = item_granter_device{}

    @editable
    TimeLimitSeconds:float = 300.0

    OnBegin<override>()<suspends>:void =
        loop:
            StartButton.InteractedWithEvent.Await()
            RaceManager.Begin()
            race:
                WaitForFinishers()
                Sleep(TimeLimitSeconds)
            RaceManager.End()

    # ゴールした順に並べて、残りがいなくなるまで待つ
    WaitForFinishers()<suspends>:void =
        var FinishOrder:[]agent = array{}
        loop:
            Finisher := RaceManager.RaceCompletedEvent.Await()
            set FinishOrder += array{Finisher}
            if (FinishOrder.Length = 1):
                WinnerGranter.GrantItem(Finisher)
            # 島にいて、まだゴールしていない人
            Remaining := for (Player : GetPlayspace().GetPlayers(), not FinishOrder.Find[Player]):
                Player
            if (Remaining.Length = 0):
                break
```

着順は、`RaceCompletedEvent`が届いた順に配列へ足すだけで決まります。デフォルトでは、ゲームが始まるとレースも始まります。ボタンで始めるこの例では、「ゲーム開始時にレースを開始」（*Start Race On Game Start*）を「いいえ」にします。周回の数は「ラップ数」（*Number Of Laps*）で決め、デフォルトは1周です。

まだゴールしていない人はゴールのたびに調べ直しているので、途中で抜けた人の分を待ち続けることはありません。

それでも、最後の1人が走らずに放置したり、ゴール前に抜けたりすると、次の`RaceCompletedEvent`は来ません。`race`で制限時間も同時に待っているのは、そこで止まらないようにするためです。

### 周回ごとに何かをしたいとき
1周するたびに`LapCompletedEvent`が、その人の最初の1周では`FirstLapCompletedEvent`も届きます。渡されるのは人だけで、何周目かは入りません。「最終ラップ」の表示を出すなら、人ごとの回数を`[agent]int`で数えます。

## 動きと注意点
- `Begin`と`End`に引数はありません。1人だけ走り直させるような操作は、このデバイスではできません。
- `RaceBeganEvent`が渡す人は「レースを始めた人」です。参加者全員の一覧ではないので、全員に何かをするときは`GetPlayspace().GetPlayers()`から取ります。

## 宣言
```verse
# Used with the `race_checkpoint_device` to create more advanced racing modes.
race_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the race begins.
    # Sends the `agent` that started the race.
    RaceBeganEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` finishes the race.
    # Sends the `agent` that finished the race.
    RaceCompletedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` completes their first lap.
    # Sends the `agent` that finished the lap.
    FirstLapCompletedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` completes a lap.
    # Sends the `agent` that finished the lap.
    LapCompletedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Begins the race.
    Begin<public>():void = external {}

    # Ends the race.
    End<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `RaceBeganEvent` | `listenable(agent)` | レースが始まったときに届く。始めた人を渡す。 |
| `RaceCompletedEvent` | `listenable(agent)` | ゴールした人を渡す。 |
| `FirstLapCompletedEvent` | `listenable(agent)` | 最初の1周を終えた人を渡す。 |
| `LapCompletedEvent` | `listenable(agent)` | 1周を終えた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Begin` | レースを始める。 |
| `End` | レースを終える。 |

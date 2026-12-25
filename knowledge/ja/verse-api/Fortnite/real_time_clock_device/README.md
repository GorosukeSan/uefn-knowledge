# real_time_clock_device

> 要約: 現実の日時になったら合図を送るデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「土曜の20時にイベントを始める」のように、現実の時刻に合わせて島の様子を変えたいときに使います。ゲームが始まってからの経過時間で動かすなら[timer_device](../timer_device/README.md)か`Sleep`です。Verseのコードで日時を計算する方法は[実時刻のページ](../../../uefn/02_SceneGraphDesign/RealTimeClockAndSchedule.md)にあります。

## 使い方
次の例は、決めた時刻になると会場の扉を開けます。時刻を過ぎてから始まった島でも、開いた状態になります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

event_opening_device := class(creative_device):

    @editable
    Clock:real_time_clock_device = real_time_clock_device{}

    @editable
    VenueDoor:barrier_device = barrier_device{}

    OnBegin<override>()<suspends>:void =
        Clock.Disable()
        race:
            Clock.TimeReachedEvent.Await()
            Clock.EnablingAfterTimeReachedEvent.Await()
            block:
                # 待つ準備ができてから有効にする
                Clock.Enable()
                Sleep(Inf)
        VenueDoor.Disable()
```

島に入る時刻は人によって違うので、「ちょうどその時刻に動いている島」と「過ぎてから始まった島」の両方を考えます。前者に届くのが`TimeReachedEvent`、後者で`Enable`を呼んだときに届くのが`EnablingAfterTimeReachedEvent`です。片方だけだと、遅れて始まった島で扉が閉まったままになります。

`race`を使っているのは、どちらか早い方で先へ進むためです。サブスクライブや`Await`より前に有効になると合図を取りこぼすので、先に`Disable`しておき、待つ準備ができてから`Enable`を呼びます。`race`の最後の`block`がその役目で、`Sleep(Inf)`を足して、この処理が先に終わらないようにしています。

## 動きと注意点
- 時刻は「年」「月」「日」「時」「分」で決めます。**タイムゾーンはGMTだけです。** 日本時間の20時に始めるなら、9時間引いて11時を入れます。デフォルトは2021年1月1日の0時なので、変えないままだと「時刻を過ぎた」と扱われます。
- まだ時刻の前なら、`Enable`を呼んだときに`EnablingBeforeTimeReachedEvent`が届きます。「開場前」の看板を出すのに使えます。
- 時刻に加えて「持続時間のタイプ」（*Duration Type*）と「持続時間の数値」（*Duration Value*）も決めておくと、その時間がたったときに`DurationElapsedEvent`が届きます。タイプのデフォルトは「即時」（*Instant*）なので、分・時・日のどれかに変えます。イベントの終わりに扉を閉めるときに使います。

## 宣言
```verse
# Used to trigger in game events based on real world time.
real_time_clock_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the optional second *Duration* time has been reached.
    DurationElapsedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target time is reached.
    TimeReachedEvent<public>:listenable(tuple()) = external {}

    # Signaled when this device is enabled after the target time has been reached.
    EnablingAfterTimeReachedEvent<public>:listenable(tuple()) = external {}

    # Signaled when this device is enabled before the target time has been reached.
    EnablingBeforeTimeReachedEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DurationElapsedEvent` | `listenable(tuple())` | 時刻から*Duration*の時間がたったときに届く。 |
| `TimeReachedEvent` | `listenable(tuple())` | 決めた時刻になったときに届く。 |
| `EnablingAfterTimeReachedEvent` | `listenable(tuple())` | 時刻を過ぎてから有効にしたときに届く。 |
| `EnablingBeforeTimeReachedEvent` | `listenable(tuple())` | 時刻の前に有効にしたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |

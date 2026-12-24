# timer.MakeSecondsEvent

> 要約: [timer](README.md)が決めた時刻を通ったときに、1回届くイベントを作ります。「残り5秒で警告する」「開始10秒後に敵を出す」のような、途中の区切りに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

last_spurt_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Match := timer:
            ReferenceClock := SecondsSinceEpochClock
            EndSeconds := 60.0
        # 終点の 5 秒手前
        Warning := Match.MakeSecondsEvent(5.0, timer_event_anchor.FromTimerEnd)
        defer:
            Warning.Cancel()
        Match.Play()
        Warning.Await()
        Print("last five seconds")
        Match.StopEvent.Await()
        Print("finished")
```

`FromTimerEnd`を付けると、終点から数えた時刻になります。`EndSeconds`を変えても「終わりの5秒前」のままです。時刻の数え方は3つあります。

| 指定 | 5 → 0のタイマーで`1.0`を渡したとき |
| --- | --- |
| 省略、または`Absolute` | 値が1.0のとき（開始から4秒後） |
| `FromTimerStart` | 開始から1秒進んだ、値が4.0のとき |
| `FromTimerEnd` | 終点の1秒手前、値が1.0のとき |

## 動きと注意点
届くのは、その時刻を過ぎた次のフレームです。0.03秒ほど遅れますが、渡される値は指定した時刻ちょうどなので、判定や表示にはその値を使います（v44.10）。

`PlayRate`や`Pause()`もそのまま効きます。2倍速にしていれば、実際には半分の時間で届きます。

`SetSeconds`で飛び越えた時刻のイベントは届きません。飛んだ先とちょうど同じ時刻のイベントは、次のフレームで届きます。時間を延ばせるタイマーでは、戻した時刻をもう一度通ると、もう一度届きます。

タイマーを止めても、イベントは登録されたまま残ります。使い終わったら、イベントの`Cancel()`を呼びます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Makes a new event that is signaled when this timer passes `Time`, with `GetSeconds()` exactly `Time` while it is signaled. Such events can be signalled multiple times if the timer is restarted, or a `SetSeconds` call puts the time back again. Events are Signaled regardless of timer direction. `SetSeconds` skips the events it jumps over, and signals the time it lands on at the next update.
MakeSecondsEvent<public>(Time:float)<transacts>:timer_event = external {}

@available {MinUploadedAtFNVersion := 4410}
@experimental
# See `MakeSecondsEvent`, but this overload allows the time to be anchored to the timer's start or end seconds. When anchored, `Time` becomes relative to the anchor and will move dynamically with it if the anchor changes. Positive values for `Time` will define an offset into the timer's range regardless of timer direction or anchor.For example: MakeSecondsEvent(5.0, timer_event_anchor.FromTimerStart) makes an event that will always Signal after the first 5 seconds, even for a timer of `{StartSeconds:=60.0, EndSeconds:=0.0}
MakeSecondsEvent<public>(Time:float, Anchor:timer_event_anchor)<transacts>:timer_event = external {}
```

## 関連
- [timerとplayable](../../../uefn/01_VerseLanguage/TimerAndPlayable.md)

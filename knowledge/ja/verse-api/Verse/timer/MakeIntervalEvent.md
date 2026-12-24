# timer.MakeIntervalEvent

> 要約: [timer](README.md)が動いている間、一定の間隔で届くイベントを作ります。残り時間の表示を1秒ごとに書き換えるときなどに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

second_display_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Countdown := timer:
            ReferenceClock := SecondsSinceEpochClock
            StartSeconds := 10.0
            EndSeconds := 0.0
        EverySecond := Countdown.MakeIntervalEvent(?Interval := 1.0)
        Subscription := EverySecond.Subscribe(ShowSeconds)
        defer:
            Subscription.Cancel()
            EverySecond.Cancel()
        Countdown.Play()
        Countdown.StopEvent.Await()

    ShowSeconds(Seconds:float):void =
        Print("{Seconds} seconds left")
```

`Sleep(1.0)`のループとの違いは、タイマーの一時停止や倍速にそのまま付いてくることと、渡される値が1.0、2.0…とちょうどの秒になることです。表示用に端数を丸める必要がありません。

範囲を絞りたいときは、`?BeginTime`と`?EndTime`を渡します。どちらも`?BeginAnchor`と`?EndAnchor`で、始まりから数えるか終点から数えるかを選べます。

## 動きと注意点
再生を始めた直後に1回、終点に着いたときにも1回届きます（v44.10）。0 → 6のタイマーを1.0の間隔にすると、0から6までの7回です。回数を数えて処理を分けるより、渡された値で判断する方が間違えません。

届くのは時刻を過ぎた次のフレームで、0.03秒ほど遅れます。

`Interval`に負の値や無限大を渡すと、エラーは出ずに、何も届かないイベントになります。

[MakeSecondsEvent](MakeSecondsEvent.md)と同じく、タイマーを止めても登録は残ります。`Subscribe`の戻り値だけでなく、イベントの方も`Cancel()`します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Makes a new event that is signaled at a regular `Interval` seconds interval, starting at `BeginTime` and ending at `EndTime`. This timer's `GetSeconds()` will report precisely when the event is signaled.
# `BeginTime` and `EndTime` are measured from their respective anchors, where positive values define an offset into the timer's range (the same as `MakeSecondsEvent`). If `EndTime` < `BeginTime`, the interval is defined starting at `BeginTime` the backwards every `Interval` seconds until `EndTime`. If `BeginTime` is infinite the times are instead the multiples of `Interval`, around 0.0. For example, an interval for the last 3 seconds of any timer, use:   MakeIntervalEvent(?Interval:=1.0,
# ?BeginTime:=3.0, ?BeginAnchor:=timer_event_anchor.FromTimerEnd,
# ?EndTime:=0.0, ?EndAnchor:=timer_event_anchor.FromTimerEnd)
# Nothing is signaled if `Interval` is negative or infinite, or if any parameter is NaN.
MakeIntervalEvent<public>(?Interval:float, ?BeginTime:float = external {}, ?BeginAnchor:timer_event_anchor = external {}, ?EndTime:float = external {}, ?EndAnchor:timer_event_anchor = external {})<transacts>:timer_event = external {}
```

# timer_event

> 要約: `timer`の[MakeSecondsEvent](../timer/MakeSecondsEvent.md)と[MakeIntervalEvent](../timer/MakeIntervalEvent.md)が返すイベントです。自分で作ることはできません。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

普通の[event](../event/README.md)と同じように、`Await()`で待つか、`Subscribe()`で関数を登録します。渡されるのは、そのときのタイマーの秒です。

## 片付けは2つある
`Subscribe`の戻り値を`Cancel()`すると、その関数だけが呼ばれなくなります。イベント自身の`Cancel()`は、タイマーへの登録を外して、だれにも届かなくします。

タイマーを止めても登録は残ります。同じタイマーをラウンドのたびに`Play()`し直すなら、イベントは最初に1度だけ作って使い回すか、終わるたびに`Cancel()`してから作り直します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

halfway_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        RoundTimer := timer:
            ReferenceClock := SecondsSinceEpochClock
            EndSeconds := 20.0
        # 1 度だけ作り、3 ラウンドで使い回す
        Halfway := RoundTimer.MakeSecondsEvent(10.0)
        defer:
            Halfway.Cancel()
        for (RoundNumber := 1..3):
            RoundTimer.Play()
            Halfway.Await()
            Print("round {RoundNumber}: halfway")
            RoundTimer.StopEvent.Await()
```

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Represents an event that is created through either `timer.MakeSecondsEvent` or `timer.MakeIntervalEvent`, to be triggered when the requisite time is reached.Such events provide the precise time of the timer (synchronized with `timer.GetSeconds()` at the point of `Signal`), and are both `cancelable` and `listenable`.
# Cancelling stops further signals. Events remain registered with a timer until canceled, even after a timer is stopped.
timer_event<public> := class<abstract><internal>(cancelable, event(float)):
    # Stop this event from being signaled any more.
    Cancel<override>()<transacts>:void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Cancel` | タイマーへの登録を外し、もう届かなくします |

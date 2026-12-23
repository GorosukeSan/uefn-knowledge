# timer.MakeIntervalEvent

> 要約: Makes a new event that is signaled at a regular `Interval` seconds interval, starting at `BeginTime` and ending at `EndTime`. This timer's `GetSeconds()` will report precisely when the event is signaled. `BeginTime` and `EndTime` are measured from their respective anchors, where positive values define an offset into the timer's range (the same as `MakeSecondsEvent`). If `EndTime` < `BeginTime`, the interval is defined starting at `BeginTime` the backwards every `Interval` seconds until `EndTime`. If `BeginTime` is infinite the times are instead the multiples of `Interval`, around 0.0. For example, an interval for the last 3 seconds of any timer, use:   MakeIntervalEvent(?Interval:=1.0, ?BeginTime:=3.0, ?BeginAnchor:=timer_event_anchor.FromTimerEnd, ?EndTime:=0.0, ?EndAnchor:=timer_event_anchor.FromTimerEnd) Nothing is signaled if `Interval` is negative or infinite, or if any parameter is NaN.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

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

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
（未検証）

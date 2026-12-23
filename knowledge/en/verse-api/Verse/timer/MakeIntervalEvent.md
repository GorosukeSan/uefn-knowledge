# timer.MakeIntervalEvent

> Summary: Makes a new event that is signaled at a regular `Interval` seconds interval, starting at `BeginTime` and ending at `EndTime`. This timer's `GetSeconds()` will report precisely when the event is signaled. `BeginTime` and `EndTime` are measured from their respective anchors, where positive values define an offset into the timer's range (the same as `MakeSecondsEvent`). If `EndTime` < `BeginTime`, the interval is defined starting at `BeginTime` the backwards every `Interval` seconds until `EndTime`. If `BeginTime` is infinite the times are instead the multiples of `Interval`, around 0.0. For example, an interval for the last 3 seconds of any timer, use:   MakeIntervalEvent(?Interval:=1.0, ?BeginTime:=3.0, ?BeginAnchor:=timer_event_anchor.FromTimerEnd, ?EndTime:=0.0, ?EndAnchor:=timer_event_anchor.FromTimerEnd) Nothing is signaled if `Interval` is negative or infinite, or if any parameter is NaN.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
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

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
(Unverified)

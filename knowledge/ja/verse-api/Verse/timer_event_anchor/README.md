# timer_event_anchor

> 要約: Defines the positional semantics of a time value passed to `timer.MakeSecondsEvent` or `timer.MakeIntervalEvent`. Positive values defined from the start or the end of the timer always lie inside its range regardless of Start/End ordering, and move relative to `StartSeconds` or `EndSeconds` if they change while the timer is playing.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Defines the positional semantics of a time value passed to `timer.MakeSecondsEvent` or `timer.MakeIntervalEvent`. Positive values defined from the start or the end of the timer always lie inside its range regardless of Start/End ordering, and move relative to `StartSeconds` or `EndSeconds` if they change while the timer is playing.
timer_event_anchor<public> := enum:
    # An absolute, constant value. For instance, in a timer that runs from 10.0 -> 20.0, a value of 15.0 is half way.
    Absolute
    # Defines a number of seconds into the timer's range from its `StartSeconds` toward `EndSeconds`.
    # The value moves with `StartSeconds` if `StartSeconds` is changed.
    # For example, a value of 5.0 on a timer that runs from 20.0 -> 0.0 will be hit after the first 5 seconds, with a timer.GetSeconds() value of 15.0
    FromTimerStart
    # Defines a number of seconds into the timer's range from its `EndSeconds` toward `StartSeconds`.
    # The value moves with `StartSeconds` if `StartSeconds` is changed.
    # For example, a value of 5.0 on a timer that runs from 20.0 -> 0.0 will be hit after the first 5 seconds, with a timer.GetSeconds() value of 15.0
    FromTimerEnd
```

- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
（未検証）

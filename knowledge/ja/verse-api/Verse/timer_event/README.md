# timer_event

> 要約: Represents an event that is created through either `timer.MakeSecondsEvent` or `timer.MakeIntervalEvent`, to be triggered when the requisite time is reached.Such events provide the precise time of the timer (synchronized with `timer.GetSeconds()` at the point of `Signal`), and are both `cancelable` and `listenable`. Cancelling stops further signals. Events remain registered with a timer until canceled, even after a timer is stopped.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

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

- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Cancel](Cancel.md) | Stop this event from being signaled any more. |

## 実機での挙動
（未検証）

# timer_event_anchor

> 要約: `timer`のイベントを「開始から5秒」「終了の5秒前」のように決めるとき、時刻をどこから数えるかを選ぶ列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

[timer.MakeSecondsEvent](../timer/MakeSecondsEvent.md)の2つ目の引数と、[timer.MakeIntervalEvent](../timer/MakeIntervalEvent.md)の`?BeginAnchor`・`?EndAnchor`に渡します。

20秒から0秒へ減るタイマーで、時刻に`5.0`を渡したときの違いです。

| 値 | 数え方 | 届くとき |
| --- | --- | --- |
| `Absolute` | タイマーの値そのもの | 値が5になったとき（開始から15秒後） |
| `FromTimerStart` | 始まりから進んだ秒数 | 値が15になったとき（開始から5秒後） |
| `FromTimerEnd` | 終わりまでの残り秒数 | 値が5になったとき（開始から15秒後） |

## 選び方
「残り5秒の警告」は`FromTimerEnd`、「開始10秒後に敵を出す」は`FromTimerStart`です。どちらもカウントダウンか数え上げかを気にせず、正の数で書けます。`StartSeconds`や`EndSeconds`を後から変えたときも、始まりや終わりに合わせて時刻が動きます。

`Absolute`は、「表示が60になったら」のように、画面に出している値と合わせたいときに使います。長さを変えても時刻は動きません。`Anchor`を省いたときも、この数え方です。

次の1行で、終わりの5秒前に届くイベントになります。待ち方と片付けまで入ったコードは、[MakeSecondsEventのサンプル](../timer/MakeSecondsEvent.md)にあります。

```verse
Warning := Match.MakeSecondsEvent(5.0, timer_event_anchor.FromTimerEnd)
```

宣言のコメントでは`FromTimerEnd`の例が`FromTimerStart`と同じ文になっていますが、動きは上の表のとおりです（v44.10）。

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

## 関連
- [timer](../timer/README.md)
- [timer_event](../timer_event/README.md)

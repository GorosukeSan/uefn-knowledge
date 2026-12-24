# clock

> 要約: 「いまの時刻」を秒で答える物のインターフェースです。`SecondsSinceEpochClock`と[timer](../timer/README.md)がこれに当たります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
自分で作る物ではなく、[timer](../timer/README.md)の`ReferenceClock`に渡すために使います。普通は、どこからでも使える`SecondsSinceEpochClock`を渡せば足ります。

別の`timer`を渡すと、親子のように動きます。次の例では、`RoundTimer`を止めると`BonusTimer`も止まります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

RunRound()<suspends>:void =
    RoundTimer := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 60.0}
    # RoundTimer の進みを基準にする
    BonusTimer := timer{ReferenceClock := RoundTimer, EndSeconds := 10.0}
    RoundTimer.Play()
    BonusTimer.Play()
    Sleep(3.0)
    # BonusTimer も一緒に止まる
    RoundTimer.Pause()
```

## 動きと注意点
`timer`は`@experimental`なので、公開する島では使えません（v44.10）。`SecondsSinceEpochClock`には付いていません。

基準にした`timer`を一時停止すると、もう片方の秒数も増えなくなりました（v44.00）。ラウンド全体の一時停止に、中の細かいタイマーを全部付いてこさせたいときに便利です。

`SecondsSinceEpochClock.GetSeconds()`は、[GetSecondsSinceEpoch](../Verse/GetSecondsSinceEpoch.md)と同じ値を返します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A clock is an object that represents a current time.
clock<native><public> := interface<computes><epic_internal>:
    @available {MinUploadedAtFNVersion := 4300}
    # Get the current time from this clock
    GetSeconds<public>()<reads>:float
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetSeconds` | その時計のいまの秒数を返す |

## 関連
- [timer](../timer/README.md)

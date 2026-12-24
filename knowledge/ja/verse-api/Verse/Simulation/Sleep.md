# Simulation.Sleep

> 要約: 指定した秒数だけ待ってから、次の行へ進みます。止まるのは呼んだ処理だけで、ほかの処理は動き続けます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使い方
`<suspends>`の関数の中で呼びます。カウントダウンの例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

CountDown(Seconds:int)<suspends>:void =
    for (Passed := 0..Seconds - 1):
        Print("{Seconds - Passed}")
        Sleep(1.0)
    Print("スタート")
```

ボタンのイベントから呼ばれる関数のように`<suspends>`が付けられない所では、`spawn{CountDown(10)}`で別の処理として始めます。

## 特別な値
| 値 | 動き |
| --- | --- |
| `0.0` | 次のフレームまで待つ。約0.033秒だった（v44.00） |
| 負の値 | 待たずに次の行へ進む |
| `Inf` | ずっと待つ。`race`などで取り消されるまで終わらない |

毎フレーム何かをする`loop`には`Sleep(0.0)`を入れます。

## 動きと注意点
- 待ち時間はフレーム単位なので、ちょうどの秒数にはなりません。`Sleep(1.5)`は約1.51秒でした（v44.00）。何度も足していくとずれるため、長い時間を測るときは[GetSimulationElapsedTime](GetSimulationElapsedTime.md)の差を使います。
- 待っている間に、プレイヤーが抜けたり、物が消えたりすることがあります。再開したあとは、使う前にもう一度確かめます。

## 宣言
```verse
# Waits specified number of seconds and then resumes. If `Seconds` = 0.0 then it waits until next tick/frame/update. If `Seconds` = Inf then it waits forever and only calls back if canceled - such as via `race`. If `Seconds` < 0.0 then it completes immediately and does not yield to other aysnc expressions.
# Waiting until the next update (0.0) is especially useful in a loop of a coroutine that needs to do some work every update and this yields to other coroutines so that it doesn't hog a processor's resources.
# Waiting forever (Inf) will have any expression that follows never be evaluated. Occasionally it is desireable to have a task never complete such as the last expression in a `race` subtask where the task must never win the race though it still may be canceled earlier.
# Immediately completing (less than 0) is useful when you want programmatic control over whether an expression yields or not.
Sleep<native><public>(Seconds:float)<suspends>:void
```

## 関連
- [GetSimulationElapsedTime](GetSimulationElapsedTime.md)
- [同フレームの処理順と Sleep の使い分け](../../../uefn/01_VerseLanguage/FrameTimingAndSleep.md)
- [race / sync / branch の使い方とハマりどころ](../../../uefn/01_VerseLanguage/RaceSyncBranch.md)

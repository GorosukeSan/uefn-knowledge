# Simulation.Sleep

> 要約: 指定秒だけ待つ。0.0 は次のフレームまで、負の値はすぐ戻る。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
# Waits specified number of seconds and then resumes. If `Seconds` = 0.0 then it waits until next tick/frame/update. If `Seconds` = Inf then it waits forever and only calls back if canceled - such as via `race`. If `Seconds` < 0.0 then it completes immediately and does not yield to other aysnc expressions.
# Waiting until the next update (0.0) is especially useful in a loop of a coroutine that needs to do some work every update and this yields to other coroutines so that it doesn't hog a processor's resources.
# Waiting forever (Inf) will have any expression that follows never be evaluated. Occasionally it is desireable to have a task never complete such as the last expression in a `race` subtask where the task must never win the race though it still may be canceled earlier.
# Immediately completing (less than 0) is useful when you want programmatic control over whether an expression yields or not.
Sleep<native><public>(Seconds:float)<suspends>:void
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Sleep(0.0) と Sleep(-1.0) で進んだ時間` → `zero=0.033396 negative=0.000000`
- 確認済み（v44.00 実機、2 種類の時計で測った長さが一致）: `Sleep(1.5) の前後で GetSecondsSinceEpoch と GetSimulationElapsedTime の差。Sleep(0.0) と Sleep(-1.0) の進み` → `epoch=1.512000 sim=1.511297 zero=0.033390 negative=0.000000`

## 例
```verse
using { /Verse.org/Simulation }
Wait(Seconds:float)<suspends>:void = Sleep(Seconds)
```

# awaitable

> 要約: `Await()`で待てる物の共通の型です。イベントと、`spawn`した処理（`task`）の両方が当てはまります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Concurrency`

## 使いどころ
「何かが終わるまで待つ」関数の引数に書きます。`awaitable(int)`で受けると、呼ぶ側は次の合図を待つ`event(int)`も、計算の終わりを待つ`task(int)`も渡せます。登録もしたいなら[listenable](../listenable/README.md)です。

使うには`using { /Verse.org/Concurrency }`が要ります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Concurrency }

result_waiter_component<public> := class<final_super>(component):
    ScoreSent<public>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        # 終わりを待つ相手が task の場合
        Calculated := AwaitWithin(spawn{Calculate()}, 3.0)
        if (Value := Calculated?):
            Print("calculated: {Value}")
        # 待つ相手が event の場合
        Received := AwaitWithin(ScoreSent, 10.0)
        if (Value := Received?):
            Print("received: {Value}")

    # 時間内に値が来なければ false
    AwaitWithin(Source:awaitable(int), LimitSeconds:float)<suspends>:?int =
        race:
            block:
                Value := Source.Await()
                option{Value}
            block:
                Sleep(LimitSeconds)
                false

    Calculate()<suspends>:int =
        Sleep(1.0)
        42
```

## 動きと注意点
同じ`Await()`でも、相手によって待ち方が変わります。イベントは、待ち始めたあとの次の合図まで待ちます。`task`は処理が終わるまで待ち、もう終わっていれば結果をすぐに返します。

そのため、受け取る関数の側では「同じ相手を2回待つと、次の値が来る」と決めつけないようにします。`task`なら、2回目も同じ値がすぐに返ってきます（v44.00）。

## 宣言
```verse
# A parametric interface implemented by events with a `payload` that can be waited on. Matched with `signalable.`
awaitable<public>(payload:type) := interface:
    (/Verse.org/Concurrency/awaitable:)Concurrency_awaitable_Variance<private>():tuple(payload) = external {}

    # Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
    Await<public>()<suspends>:payload
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Await` | 合図が来るか処理が終わるまで待ち、値を返します |

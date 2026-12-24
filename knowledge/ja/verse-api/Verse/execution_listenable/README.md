# execution_listenable

> 要約: 毎フレーム、物理の前か後に届くイベントの型です。`component`の`TickEvents.PrePhysics`と`TickEvents.PostPhysics`がこれです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
`listenable(float)`なので、`Subscribe`と`Await`の両方が使えます。届く値は、前のフレームからの経過秒です。

- `Subscribe`: 動いている間、ずっと毎フレーム処理する。返る`cancelable`を`OnEndSimulation`で外す
- `Await`: `OnSimulate`の中で、次のフレームまで1回だけ待つ

`Subscribe`のサンプルと、前と後の選び方は[tick_events](../tick_events/README.md)にあります。`Await`は次のように使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 動き始めてから、2 秒かけて 0 から 1 へ進む
fade_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        var Elapsed:float = 0.0
        loop:
            if (Elapsed >= 2.0):
                break
            # 待つのと同時に、進んだ秒数を受け取る
            set Elapsed += TickEvents.PostPhysics.Await()
            Apply(Clamp(Elapsed / 2.0, 0.0, 1.0))

    Apply(Progress:float):void =
        Print("progress {Progress}")
```

## 動きと注意点
30fpsほどで動いていたセッションでは、1秒間に`PrePhysics`と`PostPhysics`がそれぞれ30回届き、値は約0.033でした。`Cancel()`すると、そこで止まります（v44.00）。回数はフレームレートで変わるので、動く量は必ず届いた秒数を掛けて計算します。

## 宣言
```verse
@predicts_compatible
# Users to subscribe to, or await on, a DeltaTime based callback from one of the phases in a component's `TickEvents` object.
execution_listenable<native><public> := class<epic_internal>(listenable(float)):
    # Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
    Await<native><override>()<suspends>:float

    # Subscribe a callback function to this TickEvent phase. The input parameter to your function (DeltaTime) is the time that has passed between the last update and the current update.
    Subscribe<native><override>(Callback:type {_(:float):void})<transacts>:cancelable
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Await` | 次に届くまで待ち、前のフレームからの経過秒を返す |
| `Subscribe` | 毎フレーム呼ぶ関数を登録する。引数は前のフレームからの経過秒 |

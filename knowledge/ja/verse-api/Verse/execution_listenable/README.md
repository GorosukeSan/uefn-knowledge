# execution_listenable

> 要約: 物理フェーズなどからの DeltaTime ベースのコールバックを購読・待機できる `listenable(float)`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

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
| 関数 | digest の説明 |
| --- | --- |
| [Await](Await.md) | Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`. |
| [Subscribe](Subscribe.md) | Subscribe a callback function to this TickEvent phase. The input parameter to your function (DeltaTime) is the time that |

## 仕様
- UEFN 実機: `TickEvents.PrePhysics`・`PostPhysics` を 1 秒購読して各 30 回、最後の DeltaTime 0.033394。

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

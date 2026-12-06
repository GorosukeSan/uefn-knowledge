# execution_listenable

> 要約: 物理フェーズなどからの DeltaTime ベースのコールバックを購読・待機できる `listenable(float)`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@predicts_compatible
# Users to subscribe to, or await on, a DeltaTime based callback from one of the phases in a component's `TickEvents` object.
execution_listenable<native><public> := class<epic_internal>(listenable(float)):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Await](Await.md) | Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`. |
| [Subscribe](Subscribe.md) | Subscribe a callback function to this TickEvent phase. The input parameter to your function (DeltaTime) is the time that |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

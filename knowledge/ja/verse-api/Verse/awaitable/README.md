# awaitable

> 要約: 待機できる `payload` を持つイベントが実装するパラメトリックなインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Concurrency`

## 宣言
```verse
# A parametric interface implemented by events with a `payload` that can be waited on. Matched with `signalable.`
awaitable<public>(payload:type) := interface:
    (/Verse.org/Concurrency/awaitable:)Concurrency_awaitable_Variance<private>():tuple(payload) = external {}

    # Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
    Await<public>()<suspends>:payload
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Concurrency_awaitable_Variance](Concurrency_awaitable_Variance.md) |  |
| [Await](Await.md) | Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`. |

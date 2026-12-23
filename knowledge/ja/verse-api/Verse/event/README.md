# event

> 要約: 繰り返し Signal できる event。Signal は記憶されないので、Signal の後から Await しても再開しない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# A *recurring*, successively signaled parametric `event` with a `payload` allowing a simple mechanism to coordinate between concurrent tasks.
event<native><public>(t:type) := class(signalable(t), awaitable(t), @available {MinUploadedAtFNVersion := 4300} listenable(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/event:)Verse_event_Variance_Inherited<private>(:t):tuple(t, t, t) = external {}

    (/Verse.org/Verse/event:)Verse_event_Variance<private>(:t):tuple(t, t) = external {}

    # Suspends the current task until another task calls `Signal`.
    # If called during another invocation of `Signal`, the the task will still suspend and resume during the next call to `Signal`.
    Await<native><override>()<suspends>:t

    # Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.
    #
    # Tasks are resumed in the order they were suspended. Each task will perform as much work as it can until it encounters a blocking call, whereupon it will transfer control to the next suspended task.
    Signal<native><override>(Val:t):void

    @available {MinUploadedAtFNVersion := 4300}
    # Registers `Callback` to be invoked each time `Signal` is called.
    # Call `Cancel` on the returned `cancelable` to unregister `Callback`.
    Subscribe<native><override>(Callback:type {_(:t):void})<transacts>:cancelable
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Verse_event_Variance_Inherited](Verse_event_Variance_Inherited.md) |  |
| [Verse_event_Variance](Verse_event_Variance.md) |  |
| [Await](Await.md) | Suspends the current task until another task calls `Signal`. If called during another invocation of `Signal`, the the ta |
| [Signal](Signal.md) | Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.  Tasks are resumed in |
| [Subscribe](Subscribe.md) | Registers `Callback` to be invoked each time `Signal` is called. Call `Cancel` on the returned `cancelable` to unregiste |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `先に Signal(9) してから Await（0.3 秒で打ち切り）` → `awaitAfterSignal=-1`
- 片側だけ確認（v44.00 実機）: `Await 中に別の枝で Signal(7)` → `await=7`

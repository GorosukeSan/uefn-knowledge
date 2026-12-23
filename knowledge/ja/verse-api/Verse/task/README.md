# task

> 要約: `awaitable(t)` を実装する抽象タスク型 `task`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Concurrency`

## 宣言
```verse
task<native><public>(t:type) := class<abstract><final>(awaitable(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Concurrency/task:)Concurrency_task_Variance_Inherited<private>():tuple(t) = external {}

    (/Verse.org/Concurrency/task:)Concurrency_task_Variance<private>():tuple(t) = external {}

    Await<native><override>()<suspends>:t
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Concurrency_task_Variance_Inherited](Concurrency_task_Variance_Inherited.md) |  |
| [Concurrency_task_Variance](Concurrency_task_Variance.md) |  |
| [Await](Await.md) |  |

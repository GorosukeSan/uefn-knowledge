# task

> Summary: task
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Concurrency`

## Declaration
```verse
task<native><public>(t:type) := class<abstract><final>(awaitable(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Concurrency/task:)Concurrency_task_Variance_Inherited<private>():tuple(t) = external {}

    (/Verse.org/Concurrency/task:)Concurrency_task_Variance<private>():tuple(t) = external {}

    Await<native><override>()<suspends>:t
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Concurrency_task_Variance_Inherited](Concurrency_task_Variance_Inherited.md) |  |
| [Concurrency_task_Variance](Concurrency_task_Variance.md) |  |
| [Await](Await.md) |  |

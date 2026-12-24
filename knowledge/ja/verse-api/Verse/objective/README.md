# objective

> 要約: `Inactive`・`Active`・`Complete` のライフサイクルを持つ追跡可能な作業単位。状態 `State` と完了・進捗・有効化・無効化のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# A unit of trackable work with an `Inactive`, `Active` and `Complete` lifecycle. Use it for anything from an objective that simply tracks a number to a complex nested objective made of other objectives.
# * Eliminate 10 enemies: one counter that completes at its target.
# * Hold the point for 60 seconds: time accumulated while a condition holds.
# * Clear the dungeon: nested objectives that complete in sequence or together.
objective<native><public> := class<abstract><castable><unique>:
    # This objective's lifecycle state.
    var<private> State<native><public>:objective_state = external {}

    # Returns a `message` describing progress, for example `"3 / 10"`.
    GetProgress<native><native_callable><public>()<reads>:message

    # Signals `ProgressEvent`.
    SignalProgressEvent<native><final><protected>()<transacts>:void

    # Starts this objective; returns an error when it is already running or its type refuses to start it, otherwise the errors `CanActivate` returned.
    Activate<native><final><public>()<transacts>:result(void, []objective_error)

    # Succeeds if this objective may be activated; the default succeeds.
    # Veto by returning errors.
    CanActivate<native><native_callable><public>()<reads>:result(void, []objective_error)

    # Called when this objective starts.
    OnActivate<native><native_callable><protected>()<transacts>:void

    # Stops this objective; returns an error when it is not running, otherwise the errors `CanDeactivate` returned.
    Deactivate<native><final><public>()<transacts>:result(void, []objective_error)

    # Succeeds if this objective may be deactivated; the default succeeds.
    # Veto by returning errors.
    CanDeactivate<native><native_callable><public>()<reads>:result(void, []objective_error)

    # Called when this objective stops.
    OnDeactivate<native><native_callable><protected>()<transacts>:void

    # Reports this objective as complete for `Reason`; returns an error when its type refuses the report, otherwise the errors `CanComplete` returned.
    Complete<native><final><public>(Reason:complete_objective_reason)<transacts>:result(void, []objective_error)

    # Succeeds if this objective may be completed for `Reason`; the default succeeds.
    # Veto by returning errors.
    CanComplete<native><native_callable><public>(Reason:complete_objective_reason)<reads>:result(void, []objective_error)

    # Called after this objective is complete, possibly more than once.
    OnComplete<native><native_callable><protected>(Reason:complete_objective_reason)<transacts>:void

    # Signaled when this objective completes.
    CompleteEvent<native><final><public>:listenable(objective_complete_event_data) = external {}

    # Signaled when this objective's progress changes.
    ProgressEvent<native><final><public>:listenable(objective) = external {}

    # Signaled when this objective is activated.
    ActivateEvent<native><final><public>:listenable(objective) = external {}

    # Signaled when this objective is deactivated.
    DeactivateEvent<native><final><public>:listenable(objective) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `State` | `var<private> State<native><public>:objective_state = external {}` | この objective のライフサイクル上の状態。 |
| `CompleteEvent` | `CompleteEvent<native><final><public>:listenable(objective_complete_event_data) = external {}` | この objective が達成されたときに通知する。 |
| `ProgressEvent` | `ProgressEvent<native><final><public>:listenable(objective) = external {}` | この objective の進捗が変わったときに通知する。 |
| `ActivateEvent` | `ActivateEvent<native><final><public>:listenable(objective) = external {}` | この objective が有効化されたときに通知する。 |
| `DeactivateEvent` | `DeactivateEvent<native><final><public>:listenable(objective) = external {}` | この objective が無効化されたときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetProgress](GetProgress.md) | 進捗を表す `message`（例: `"3 / 10"`）を返す。 |
| [SignalProgressEvent](SignalProgressEvent.md) | Signals `ProgressEvent`. |
| [Activate](Activate.md) | この目標を開始する。すでに実行中か、型が開始を拒むときはエラーを返し、それ以外では `CanActivate` が返したエラーを返す。 |
| [CanActivate](CanActivate.md) | この目標を有効化してよいときに成功する。既定では成功する。エラーを返すと拒否（拒否権）になる。 |
| [OnActivate](OnActivate.md) | この目標が開始されたときに呼ばれる。 |
| [Deactivate](Deactivate.md) | この目標を停止する。実行中でないときはエラーを返し、それ以外では `CanDeactivate` が返したエラーを返す。 |
| [CanDeactivate](CanDeactivate.md) | この目標を無効化してよいときに成功する。既定では成功する。エラーを返すと拒否になる。 |
| [OnDeactivate](OnDeactivate.md) | この目標が停止したときに呼ばれる。 |
| [Complete](Complete.md) | `Reason` でこの目標が完了したと報告する。型が報告を拒むときはエラーを返し、それ以外では `CanComplete` が返したエラーを返す。 |
| [CanComplete](CanComplete.md) | `Reason` でこの目標を完了してよいときに成功する。既定では成功する。エラーを返すと拒否になる。 |
| [OnComplete](OnComplete.md) | この目標が完了した後に呼ばれる。複数回呼ばれることがある。 |

## 仕様（宣言）
- 状態遷移（実機の記録）: 新しい objective は `Inactive`。`Activate` 後は `Active`、`Deactivate` で `Inactive` に戻る。`Complete` 後は `Complete`。未開始のまま `Complete` しても `Complete` になる。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

kill_goal := class(objective):
    var Kills:int = 0
    GetProgress<override>()<reads>:message = KillProgress

KillProgress<localizes>:message = "kills"

Watch(O:objective):void =
    O.CompleteEvent.Subscribe(OnDone)

OnDone(D:objective_complete_event_data):void =
    if (succeed_objective_reason[D.Reason]):
        Print("goal done")
```

# interactable_cooldown

> 要約: インタラクト後の全体クールダウン（Duration 秒、RemainingDuration、終わると ExpiredEvent）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Used to set a cooldown when interacted.
interactable_cooldown<native><public> := class<concrete>:
    @editable
    # The number of seconds after a successful interaction, before being able to initiate a subsequent interaction for anyone.
    # This is only used if duration is greater than 0.0. Modifying this does not affect the RemainingDuration.
    # When a cooldown starts on the component all other interactions are canceled.
    var Duration<native><public>:float = external {}

    # The remaining cooldown, in seconds, before new interactions can be initiated on this component.
    var<public> RemainingDuration<public>:float = external {}

    # Event which fires when the shared cooldown expires.
    ExpiredEvent<native><public>:listenable(tuple()) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Duration` `@editable` | `var Duration<native><public>:float = external {}` | The number of seconds after a successful interaction, before being able to initiate a subsequent interaction for anyone. This is only used if duration is greate |
| `RemainingDuration` | `var<public> RemainingDuration<public>:float = external {}` | The remaining cooldown, in seconds, before new interactions can be initiated on this component. |
| `ExpiredEvent` | `ExpiredEvent<native><public>:listenable(tuple()) = external {}` | Event which fires when the shared cooldown expires. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `interactable_cooldown{} の既定値` → `default=(duration=0.000000,remaining=0.000000)`

## 仕様
- 宣言は `class<concrete>`（digest）。`interactable_cooldown{}` で作れ、既定は `Duration` = 0.0・`RemainingDuration` = 0.0（UEFN 実機の記録）。`basic_interactable_component` の `Cooldown`（`?interactable_cooldown`）に持たせる。
- 5 秒の設定で `Start[]` が成功した直後、`CanInteract[]` は失敗し、`GetRemainingCooldownDurationAffectingAgent` は約 4.9 秒（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 5 秒のクールダウンが明けたら知らせる
WatchCooldown(C:basic_interactable_component)<suspends>:void =
    if (Cd := C.Cooldown?):
        Cd.ExpiredEvent.Await()
        Print("クールダウン明け")
```

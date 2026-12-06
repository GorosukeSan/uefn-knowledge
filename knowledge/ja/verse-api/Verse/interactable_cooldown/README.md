# interactable_cooldown

> 要約: インタラクト後の全体クールダウン（Duration 秒、RemainingDuration、終わると ExpiredEvent）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Used to set a cooldown when interacted.
interactable_cooldown<native><public> := class<concrete>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Duration` `@editable` | `var Duration<native><public>:float = external {}` | The number of seconds after a successful interaction, before being able to initiate a subsequent interaction for anyone. This is only used if duration is greate |
| `RemainingDuration` | `var<public> RemainingDuration<public>:float = external {}` | The remaining cooldown, in seconds, before new interactions can be initiated on this component. |
| `ExpiredEvent` | `ExpiredEvent<native><public>:listenable(tuple()) = external {}` | Event which fires when the shared cooldown expires. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `interactable_cooldown{} の既定値` → `default=(duration=0.000000,remaining=0.000000)`

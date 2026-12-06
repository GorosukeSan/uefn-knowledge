# fort_leashable

> 要約: リーシュ（引き綱）できるオブジェクト用のインターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `guard_actions_component` instead."}
fort_leashable<public> := interface<epic_internal>:
```

- `@deprecated {Message := "Use `guard_actions_component` instead."}`: 非推奨

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetLeashPosition](SetLeashPosition.md) | Set custom leash position. 'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters). 'OuterRadius' ranges from 0.0 to 2 |
| [SetLeashAgent](SetLeashAgent.md) | Set the agent to be the new center of the leash. 'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters). 'OuterRadius |
| [ClearLeash](ClearLeash.md) | Removes the current leash. |

## 注意点
- 非推奨: `guard_actions_component` を使う。

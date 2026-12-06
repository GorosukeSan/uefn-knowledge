# interactable_success_limit

> 要約: 成功できる回数の上限（MaxSuccessfulInteractions）と今までの成功回数。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Used to set a limit of times to interact.
interactable_success_limit<native><public> := class<concrete>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MaxSuccessfulInteractions` | `var MaxSuccessfulInteractions<public>:?int = external {}` | The number of times the component can be successfully interacted with. A value of false is unlimited. When SuccessfulInteractionCount reaches MaxSuccessfulInter |
| `SuccessfulInteractionCount` | `var SuccessfulInteractionCount<public>:int = external {}` | The number of times this component has had a successful interaction. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ClearSuccessfulInteractionCount](ClearSuccessfulInteractionCount.md) | Resets the counter for the times this component has had a successful interaction. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `interactable_success_limit{} の既定と、成功回数を 1 にして ClearSuccessfulInteractionCount` → `defaultMax=none count set1=0 afterClear=0`

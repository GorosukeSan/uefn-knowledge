# widget

> 要約: プレイヤーの画面に描かれるすべての UI 要素の基底クラス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Base class for all UI elements drawn on the `player`'s screen.
widget<native><public> := class<abstract><unique><epic_internal>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetVisibility](SetVisibility.md) | Shows or hides the `widget` without removing itself from the containing `player_ui`. See `widget_visibility` for details |
| [GetVisibility](GetVisibility.md) | Returns the current `widget_visibility` state. |
| [SetEnabled](SetEnabled.md) | Enables or disables whether the `player` can interact with this `widget`. |
| [IsEnabled](IsEnabled.md) | `true` if this `widget` can be modified interactively by the player. |
| [GetParentWidget](GetParentWidget.md) | Returns the `widget`'s parent `widget`. Fails if no parent exists, such as if this `widget` is not in the `player_ui` or |
| [GetRootWidget](GetRootWidget.md) | Returns the `widget` that added this `widget` to the `player_ui`. The root `widget` will return itself. Fails if this `w |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接継承できない。

# widget

> 要約: プレイヤーの画面に描かれるすべての UI 要素の基底クラス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Base class for all UI elements drawn on the `player`'s screen.
widget<native><public> := class<abstract><unique><epic_internal>:
    # Shows or hides the `widget` without removing itself from the containing `player_ui`.
    # See `widget_visibility` for details.
    SetVisibility<native><public>(InVisibility:widget_visibility):void

    # Returns the current `widget_visibility` state.
    GetVisibility<native><public>():widget_visibility

    # Enables or disables whether the `player` can interact with this `widget`.
    SetEnabled<native><public>(InIsEnabled:logic):void

    # `true` if this `widget` can be modified interactively by the player.
    IsEnabled<native><public>():logic

    # Returns the `widget`'s parent `widget`.
    # Fails if no parent exists, such as if this `widget` is not in the `player_ui` or is itself the root `widget`.
    GetParentWidget<native><public>()<transacts><decides>:widget

    # Returns the `widget` that added this `widget` to the `player_ui`. The root `widget` will return itself.
    # Fails if this `widget` is not in the `player_ui`.
    GetRootWidget<native><public>()<transacts><decides>:widget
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

## 仕様（宣言）
- `canvas` `overlay` `stack_box` `button` は `<final>`。`class(button){}` と `class(canvas){}` は V3569（final な class は継承できない）。`texture_block` `material_block` は `<final>` が無いが、`widget` 自体が継承不可なので、自作サブクラスは作れても widget として画面に載せる使い道は実機で確かめていない。
- 画面に出すには `GetPlayerUI[Player]` で取れる `player_ui` の `AddWidget` に渡す。`widget` を画面に足す前は `GetParentWidget` も `GetRootWidget` も失敗する（実機。各ページの記録を参照）。

## 注意点
- `<epic_internal>` のためユーザーコードからは直接継承できない。

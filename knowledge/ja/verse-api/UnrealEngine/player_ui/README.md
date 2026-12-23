# player_ui

> 要約: プレイヤーの UI に `widget` を追加・削除するための主なインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# The main interface for adding and removing `widget`s to a player's UI.
player_ui<native><public> := class<final><epic_internal>:
    # Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options.
    AddWidget<native><public>(Widget:widget):void

    # Adds `Widget` to this `player_ui` using `Slot` for configuration options.
    AddWidget<native><public>(Widget:widget, Slot:player_ui_slot):void

    # Removes `Widget` from this `player_ui`.
    RemoveWidget<native><public>(Widget:widget):void

    # Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect.
    # If `SetFocus` is called before `AddWidget`, the `widget` will be focused after `AddWidget` is called,
    # unless a SetFocus is called on a different `widget` by the time `AddWidget` is called.
    SetFocus<native><public>(Widget:widget):void
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddWidget](AddWidget.md) | Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options. |
| [RemoveWidget](RemoveWidget.md) | Removes `Widget` from this `player_ui`. |
| [SetFocus](SetFocus.md) | Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect. If `SetFocus |

## 仕様（宣言）
- `AddWidget` した widget が画面に残るのはプレイヤーが参加している間。`AddWidget` と対の `RemoveWidget` を `defer` などで必ず呼ぶ作り方がおすすめ。

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

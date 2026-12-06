# player_ui

> 要約: プレイヤーの UI に `widget` を追加・削除するための主なインターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# The main interface for adding and removing `widget`s to a player's UI.
player_ui<native><public> := class<final><epic_internal>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddWidget](AddWidget.md) | Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options. |
| [RemoveWidget](RemoveWidget.md) | Removes `Widget` from this `player_ui`. |
| [SetFocus](SetFocus.md) | Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect. If `SetFocus |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

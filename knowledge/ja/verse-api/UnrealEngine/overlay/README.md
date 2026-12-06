# overlay

> 要約: ウィジェットを重ねて表示するオーバーレイコンテナ。スロットの一覧 `Slots` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Overlay is a container consisting of widgets stacked on top of each other.
overlay<native><public> := class<final>(widget):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Slots` | `Slots<native><public>:[]overlay_slot = external {}` | The child widgets of the overlay. Used only during initialization of the widget and not modified by Add/RemoveWidget. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddWidget](AddWidget.md) | Add a new child slot to the overlay. Slots are added at the end. |
| [RemoveWidget](RemoveWidget.md) | Removes a slot containing the given widget |

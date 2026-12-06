# stack_box

> 要約: ウィジェットを縦または横に並べるスタックボックスのコンテナ。スロットの一覧と向き `Orientation` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Stack box is a container of a list of widgets stacked either vertically or horizontally.
stack_box<native><public> := class<final>(widget):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Slots` | `Slots<native><public>:[]stack_box_slot = external {}` | The child widgets of the stack box. Used only during initialization of the widget and not modified by Add/RemoveWidget. |
| `Orientation` | `Orientation<native><public>:orientation` | The orientation of the stack box. Either stack widgets horizontal or vertical. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddWidget](AddWidget.md) | Add a new child slot to the stack box. Slots are added at the end. |
| [RemoveWidget](RemoveWidget.md) | Removes a slot containing the given widget |

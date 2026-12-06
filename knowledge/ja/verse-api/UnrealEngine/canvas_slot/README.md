# canvas_slot

> 要約: `canvas` ウィジェット用のスロット構造体。アンカー、オフセット、内容へのサイズ合わせ、配置、`ZOrder`、`Widget` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Slot for a canvas widget.
canvas_slot<native><public> := struct:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Anchors` | `Anchors<native><public>:anchors = external {}` | The border for the margin and how the widget is resized with its parent. Values are defined between 0.0 and 1.0. |
| `Offsets` | `Offsets<native><public>:margin = external {}` | The offset that defined the size and position of the widget. When the anchors are well defined, the Offsets.Left represent the distance in pixels from the Ancho |
| `SizeToContent` | `SizeToContent<native><public>:logic = external {}` | When true we use the widget's desired size. The size calculated by the Offsets is ignored. |
| `Alignment` | `Alignment<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | Alignment is the pivot/origin point of the widget. Starting in the upper left at (0.0,0.0), ending in the lower right at (1.0,1.0). |
| `ZOrder` | `ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}` | Z Order of this slot relative to other slots in this canvas panel. Higher values are rendered last (and so they will appear to be on top) |
| `Widget` | `Widget<native><public>:widget` | The widget assigned to this slot. |

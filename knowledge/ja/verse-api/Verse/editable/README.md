# editable

> 要約: エディターでの編集可能フィールドを示すアトリビュート。ツールチップ `ToolTip` とカテゴリ `Categories` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable<public> := class<computes>(attribute):
    # The tooltip displayed in the editor.
    ToolTip<public>:message = external {}

    # The categories displayed in the editor.
    Categories<public>:[]message = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ToolTip` | `ToolTip<public>:message = external {}` | The tooltip displayed in the editor. |
| `Categories` | `Categories<public>:[]message = external {}` | The categories displayed in the editor. |

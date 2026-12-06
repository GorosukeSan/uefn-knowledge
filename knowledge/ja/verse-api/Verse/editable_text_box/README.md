# editable_text_box

> 要約: テキストボックスで編集するフィールド用の `editable`。複数行か `MultiLine` と最大長 `MaxLength` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Simulation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_text_box<public> := class<final><computes>(editable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MultiLine` | `MultiLine<public>:logic = external {}` | True if the editor text box should support multiple lines. |
| `MaxLength` | `MaxLength<public>:int = external {}` | The maximum length of the text. |

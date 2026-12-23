# editable_container

> 要約: コンテナ型フィールド用の `editable`。要素の並べ替えを許可するか `AllowReordering` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_container<public> := class<final><computes>(editable):
    # If true, allows reordering of the container elements in the editor.
    AllowReordering<public>:logic = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AllowReordering` | `AllowReordering<public>:logic = external {}` | If true, allows reordering of the container elements in the editor. |

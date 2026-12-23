# export_metadata

> 要約: カテゴリ・キー・値を持つエクスポート用メタデータのアトリビュート。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Diagnostics`

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@attribscope_function
@attribscope_interface
export_metadata<epic_internal> := class<computes>(attribute):
    Category<public>:string

    Key<public>:string

    Value<public>:string
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Category` | `Category<public>:string` |  |
| `Key` | `Key<public>:string` |  |
| `Value` | `Value<public>:string` |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

# export_metadata

> 要約: digestの宣言に、エディタや公開の仕組みへ渡す情報を付けるための属性です。自分のコードには付けられません。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Diagnostics`

## 使い方
digestを読んでいて`@export_metadata {Category := …; Key := …; Value := …}`を見かけても、その型の使い方には関係ありません。読み飛ばして大丈夫です。

使ってよいかどうかに関わる属性は、使えるようになったバージョンを示す[@available](../../../verse-language/available.md)と、公開する島では使えないことを示す[@experimental](../../../verse-language/experimental.md)です。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Category` | `string` | 情報の分類 |
| `Key` | `string` | 項目の名前 |
| `Value` | `string` | 値 |

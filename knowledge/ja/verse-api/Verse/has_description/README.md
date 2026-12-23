# has_description

> 要約: 説明的な名前やテキストを提供するインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Presentation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Interface that provides descriptive names or text.
has_description<native><public> := interface:
    @editable
    # The display name of this entity.
    var Name<public>:message

    @editable
    # The full description of this entity.
    var Description<public>:message

    @editable
    # A shortened description of this entity.
    var ShortDescription<public>:message
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Name` `@editable` | `var Name<public>:message` | The display name of this entity. |
| `Description` `@editable` | `var Description<public>:message` | The full description of this entity. |
| `ShortDescription` `@editable` | `var ShortDescription<public>:message` | A shortened description of this entity. |

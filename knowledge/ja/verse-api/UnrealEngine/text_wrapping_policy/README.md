# text_wrapping_policy

> 要約: テキストの折り返し方針を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Text wrapping policy values:
# LineBreak: Allows breaking a line only at line-break iterator for wrapping.
# PerCharacter: Allows breaking a line after any character for wrapping.
text_wrapping_policy<native><public> := enum:
    LineBreak
    PerCharacter
```

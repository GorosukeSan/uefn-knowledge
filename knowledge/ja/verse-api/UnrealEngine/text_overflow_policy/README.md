# text_overflow_policy

> 要約: テキストがはみ出したときの扱い（クリップ、省略記号など）を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Text overflow policy values:
# Clip: Overflowing text will be clipped.
# Ellipsis: Overflowing text will be replaced with an ellipsis.
text_overflow_policy<native><public> := enum:
```

## 値
```verse
Clip
Ellipsis
```

# has_icon

> 要約: アイコンを提供するインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Assets`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Interface that provides an icon.
has_icon<native><public> := interface:
    @editable
    # A texture used as the 2D visual representation of this entity (e.g. an icon or portrait).
    var Icon<public>:texture
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Icon` `@editable` | `var Icon<public>:texture` | A texture used as the 2D visual representation of this entity (e.g. an icon or portrait). |

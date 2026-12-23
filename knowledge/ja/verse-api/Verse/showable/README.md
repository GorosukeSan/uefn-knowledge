# showable

> 要約: 表示・非表示を切り替えられるインスタンスを持つクラスが実装するインターフェース。`Show` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Implemented by classes whose instances can change visibility to be shown or hidden.
showable<native><public> := interface:
    # Set this value to hide or show the class.
    var Show<public>:logic
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Show` | `var Show<public>:logic` | Set this value to hide or show the class. |

# enableable

> 要約: 有効化・無効化できるインスタンスを持つクラスが実装するインターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Implemented by classes whose instances can be enabled and disabled.
enableable<native><public> := interface<public>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enable this object. |
| [Disable](Disable.md) | Disable this object. |
| [IsEnabled](IsEnabled.md) | Succeeds if the object is enabled, fails if it’s disabled. |

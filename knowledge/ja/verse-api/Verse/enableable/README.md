# enableable

> 要約: 有効化・無効化できるインスタンスを持つクラスが実装するインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Implemented by classes whose instances can be enabled and disabled.
enableable<native><public> := interface<public>:
    # Enable this object.
    Enable<public>():void

    # Disable this object.
    Disable<public>():void

    # Succeeds if the object is enabled, fails if it’s disabled.
    IsEnabled<public>()<transacts><decides>:void
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enable this object. |
| [Disable](Disable.md) | Disable this object. |
| [IsEnabled](IsEnabled.md) | Succeeds if the object is enabled, fails if it’s disabled. |

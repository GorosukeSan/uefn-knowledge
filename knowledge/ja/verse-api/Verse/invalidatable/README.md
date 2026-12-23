# invalidatable

> 要約: 実行時に無効になりうるインスタンスを持つクラスが実装するインターフェース（`disposable` を継承）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Implemented by classes whose instances can become invalid at runtime.
invalidatable<native><public> := interface(disposable):
    # Succeeds if this object is still valid.
    IsValid<public>()<transacts><decides>:void
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsValid](IsValid.md) | Succeeds if this object is still valid. |

# modifier

> 要約: 変更の評価方法を提供するためにクラスが実装するパラメトリックなインターフェース `modifier`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Implemented by classes to provide a method for modification evaluation.
modifier<native><public>(t:type) := interface<computes>:
    (/Verse.org/Verse/modifier:)Verse_modifier_Variance<private>(:t):tuple(t) = external {}

    Evaluate<native_callable><public>(InValue:t)<reads>:t
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Verse_modifier_Variance](Verse_modifier_Variance.md) |  |
| [Evaluate](Evaluate.md) |  |

## 仕様
- UEFN 実機で、`modifier(int)` を実装した足し算と掛け算の `Evaluate(5)` は 6 と 10。

## 注意点
- 実験的（`@experimental`）な機能。

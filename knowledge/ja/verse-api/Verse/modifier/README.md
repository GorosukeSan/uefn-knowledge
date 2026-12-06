# modifier

> 要約: 変更の評価方法を提供するためにクラスが実装するパラメトリックなインターフェース `modifier`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Implemented by classes to provide a method for modification evaluation.
modifier<native><public>(t:type) := interface<computes>:
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Verse_modifier_Variance](Verse_modifier_Variance.md) |  |
| [Evaluate](Evaluate.md) |  |

## 注意点
- 実験的（`@experimental`）な機能。

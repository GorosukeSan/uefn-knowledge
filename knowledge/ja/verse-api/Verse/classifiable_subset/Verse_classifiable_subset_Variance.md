# classifiable_subset.Verse_classifiable_subset_Variance

> 要約: 型の変性（variance）を扱うためにコンパイラが内部的に使う関数。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
(/Verse.org/Verse/classifiable_subset:)Verse_classifiable_subset_Variance<private>():tuple(element_type, element_type, element_type) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 実機の対象外（v44.00）: `<private>` の内部用の関数（型の分散をコンパイラに伝えるためのもの）。

## 注意点
- `<private>` のためユーザーコードからは呼べない。

# classifiable_subset.CovarianceConstraint

> 要約: 変性を正しく制約するための一時的な関数。要素型 `element_type` のオプションを返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Temporary function for constraining variance correctly.
CovarianceConstraint<protected>():?element_type = external {}
```

## 性質（宣言から）
- `<protected>`: 派生クラスの中からだけ呼べる
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 実機の対象外（v44.00）: `<protected>` の内部用の関数。

## 注意点
- `<protected>`。内部用の一時的な関数で、通常は使わない。

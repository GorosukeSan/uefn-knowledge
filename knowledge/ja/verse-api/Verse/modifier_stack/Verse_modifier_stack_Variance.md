# modifier_stack.Verse_modifier_stack_Variance

> 要約: 型の変性（variance）を扱うためにコンパイラが内部的に使う関数。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
(/Verse.org/Verse/modifier_stack:)Verse_modifier_stack_Variance<private>(:t, :t, :t, :t, :t):tuple(t, t, t, t, t) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 実機の対象外（v44.00）: `<private>` の内部用の関数（型の分散をコンパイラに伝えるためのもの）。

## 変性関数の形と、実際の代入の可否

## 注意点
- `<private>` のためユーザーコードからは呼べない。

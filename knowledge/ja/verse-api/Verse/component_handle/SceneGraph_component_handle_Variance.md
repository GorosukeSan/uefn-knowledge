# component_handle.SceneGraph_component_handle_Variance

> 要約: 型の変性（variance）を扱うためにコンパイラが内部的に使う関数。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
(/Verse.org/SceneGraph/component_handle:)SceneGraph_component_handle_Variance<private>():tuple(t, t) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `<private>` のためユーザーコードからは呼べない。

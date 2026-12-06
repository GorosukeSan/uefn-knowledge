# has_objective.SetObjective

> 要約: 目標（`objective`）を `InObjective` に置き換える。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Replaces the objective.
SetObjective<native_callable><public>(InObjective:objective)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

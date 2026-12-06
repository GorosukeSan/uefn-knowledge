# FortPlayerUtilities.GetSpectators

> 要約: `InAgent` を観戦している `agent` の配列を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/FortPlayerUtilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns an `[]agent`s currently spectating `InAgent`.
(InAgent:agent).GetSpectators<native><public>()<transacts>:[]agent
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `agent` の値に対して `X.GetSpectators(...)` と呼ぶ

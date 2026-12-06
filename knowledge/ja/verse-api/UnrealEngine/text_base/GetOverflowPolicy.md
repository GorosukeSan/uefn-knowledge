# text_base.GetOverflowPolicy

> 要約: 文字があふれたときの扱い（Clip / Ellipsis）を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the policy that determine what happens when the text is longer than its allowed length.
GetOverflowPolicy<native><public>():text_overflow_policy
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultOverflowPolicy := Ellipsis の GetOverflowPolicy` → `default=Clip defaultEllipsis=Ellipsis`

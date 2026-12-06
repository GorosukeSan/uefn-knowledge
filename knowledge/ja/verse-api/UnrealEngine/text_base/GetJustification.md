# text_base.GetJustification

> 要約: 文字の揃え方（text_justification）を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the text justification in the widget.
GetJustification<native><public>():text_justification
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultJustification := Right の GetJustification` → `default=Left defaultRight=Right`

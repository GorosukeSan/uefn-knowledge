# text_base.SetJustification

> 要約: 文字の揃え方を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the text justification in the widget.
SetJustification<native><public>(InJustification:text_justification):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足さずに Center、画面上で InvariantRight を設定して読む` → `offScreen(Center)=Center onScreen(InvariantRight)=Right`

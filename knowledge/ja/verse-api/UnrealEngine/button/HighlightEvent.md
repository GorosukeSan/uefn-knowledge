# button.HighlightEvent

> 要約: マウスなどが button に乗ったときのイベント。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
HighlightEvent<public>():listenable(widget_message) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `HighlightEvent を購読、InputMode All で足して SetFocus、0.2 秒待つ` → `highlightsAfterSetFocus=0`

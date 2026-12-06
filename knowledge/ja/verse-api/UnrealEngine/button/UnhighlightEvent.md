# button.UnhighlightEvent

> 要約: マウスなどが button から離れたときのイベント。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
UnhighlightEvent<public>():listenable(widget_message) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `UnhighlightEvent を購読、InputMode All で足して SetFocus → RemoveWidget` → `unhighlightsAfterRemove=0`

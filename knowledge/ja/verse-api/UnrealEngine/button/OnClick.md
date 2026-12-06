# button.OnClick

> 要約: button が押されたときのイベント（widget_message）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Subscribable event that fires when the button is clicked.
OnClick<public>():listenable(widget_message) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `OnClick().Subscribe して画面に 0.2 秒出す（押さない）` → `subscribed ok, clicksWithoutInput=0`

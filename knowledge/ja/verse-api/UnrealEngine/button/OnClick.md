# button.OnClick

> 要約: button が押されたときのイベント（widget_message）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Subscribable event that fires when the button is clicked.
OnClick<public>():listenable(widget_message) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `OnClick().Subscribe して画面に 0.2 秒出す（押さない）` → `subscribed ok, clicksWithoutInput=0`

## 仕様（宣言）
- `widget_message` は `Player`（押したプレイヤー）と `Source`（押された widget）の 2 つの読み取り専用フィールド。`Source` は `widget` 型なので、`button` として使うには型の確認が必要。
- 実機: 押さずに 0.2 秒表示しただけでは、クリックの数は 0 のまま（予想どおり）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Watch(Item:button):cancelable =
    Item.OnClick().Subscribe(OnClicked)

OnClicked(Message:widget_message):void =
    Print("clicked")
```

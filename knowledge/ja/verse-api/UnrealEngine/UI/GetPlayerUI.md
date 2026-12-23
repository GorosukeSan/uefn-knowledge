# UI.GetPlayerUI

> 要約: プレイヤーの player_ui（画面に widget を足す先）を返す。取れなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Returns the `player_ui` associated with `Player`.
# Fails if there is no `player_ui` associated with `Player`.
GetPlayerUI<native><public>(Player:player)<transacts><decides>:player_ui
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーで GetPlayerUI[] → text_block を足して外す` → `ok addWidgetWorks parentAfterAdd=none`

## 仕様（宣言）
- 失敗する場合は digest で「そのプレイヤーに `player_ui` が無いとき」。退出したプレイヤーなどで失敗する、と読めるが、条件の実機確認は無い。
- 実機: 取得した `player_ui` に `text_block` を足して外せた。
- `player` ごとに別の `player_ui` を返す（digest の説明: 「`Player` に結びつく `player_ui`」）。全員に同じ widget を見せたいときは、全プレイヤーで繰り返し `AddWidget` する。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Show(Player:player, Widget:widget):void =
    # プレイヤーの画面にウィジェットを足す
    if (PlayerUI := GetPlayerUI[Player]):
        PlayerUI.AddWidget(Widget)
```

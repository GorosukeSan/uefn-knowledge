# player_ui.AddWidget

> 要約: プレイヤーの画面に widget を足す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options.
AddWidget<native><public>(Widget:widget):void

# Adds `Widget` to this `player_ui` using `Slot` for configuration options.
AddWidget<native><public>(Widget:widget, Slot:player_ui_slot):void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `text_block を AddWidget → GetText / GetVisibility / IsEnabled / GetParentWidget / GetRootWidget → RemoveWidget` → `text=probe vis=Visible enabled=true parent=none root=has`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: canvas が出た

## 仕様（宣言）
- 足した後の `widget` は、`GetParentWidget` が失敗し（根だから）、`GetRootWidget` が自分自身を返す（実機）。
- 同じ widget を 2 回 `AddWidget` したときの挙動は実機で未確認。
- `AddWidget` の後に widget の表示状態が `Visible` のまま、有効状態が `true` のままになる（実機: vis=Visible enabled=true）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Show(PlayerUI:player_ui, Widget:widget):void =
    PlayerUI.AddWidget(Widget)
```

# player_ui.SetFocus

> 要約: widget にキーボードなどのフォーカスを当てる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect.
# If `SetFocus` is called before `AddWidget`, the `widget` will be focused after `AddWidget` is called,
# unless a SetFocus is called on a different `widget` by the time `AddWidget` is called.
SetFocus<native><public>(Widget:widget):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `InputMode All で button_loud を足して SetFocus、足していない text_block に SetFocus、外す` → `no error`

## 仕様（宣言）
- 実機: `InputMode All` で `button_loud` を足して `SetFocus` しても、足していない `text_block` に `SetFocus` しても、エラーにならなかった。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Focus(PlayerUI:player_ui, Widget:widget):void =
    PlayerUI.SetFocus(Widget)
```

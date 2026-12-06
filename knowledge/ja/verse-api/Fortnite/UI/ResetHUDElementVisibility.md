# UI.ResetHUDElementVisibility

> 要約: HUD 要素の集合の表示状態をリセットする。全プレイヤーに影響する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
@deprecated {Message := "Use `fort_playspace.GetHUDController().ResetElementVisibility()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().ResetElementVisibility()`.
# Resets the visibility for a set of HUD elements.
(PlayerUI:player_ui).ResetHUDElementVisibility<native><public>(HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `fort_playspace.GetHUDController().ResetElementVisibility()` instead."}`: 非推奨
- 拡張関数: `player_ui` の値に対して `X.ResetHUDElementVisibility(...)` と呼ぶ

## 注意点
- 非推奨。代わりに `fort_playspace.GetHUDController().ResetElementVisibility()` を使う。

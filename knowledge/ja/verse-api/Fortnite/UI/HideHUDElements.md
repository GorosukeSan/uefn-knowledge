# UI.HideHUDElements

> 要約: HUD 要素の集合を非表示にする。全プレイヤーに影響する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
@deprecated {Message := "Use `fort_playspace.GetHUDController().HideElements()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().HideElements()`.
# Hides a set of HUD elements.
(PlayerUI:player_ui).HideHUDElements<native><public>(HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `fort_playspace.GetHUDController().HideElements()` instead."}`: 非推奨
- 拡張関数: `player_ui` の値に対して `X.HideHUDElements(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `HideHUDElements → ResetHUDElementVisibility` → `no error`

## 注意点
- 非推奨。代わりに `fort_playspace.GetHUDController().HideElements()` を使う。

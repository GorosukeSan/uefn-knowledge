# fort_hud_controller.ResetElementsForPlayer

> 要約: 1人のプレイヤーについて、指定したHUD要素のプレイヤー別の表示ルールをリセットする。`PerPlayer` 関数以外で設定されたルールはリセットされない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Resets the player-specific visibility rules of a set of HUD elements for a single player. Note: This will not reset rules that have been set by means other than the 'PerPlayer' functions.
ResetElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

# fort_hud_controller.ShowElementsForPlayer

> 要約: 指定したHUD要素を1人のプレイヤーに表示する。全体向けのルールを上書きし、元に戻すには `ResetElementsForPlayer` を呼ぶ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
ShowElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

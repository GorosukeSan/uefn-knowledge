# fort_hud_controller.ResetElementVisibility

> 要約: 指定したHUD要素の表示設定を全プレイヤー分リセットする。`ForPlayer` 関数で設定したプレイヤー別のルールは消えず、`ResetElementsForPlayer` でのみリセットできる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
ResetElementVisibility<public>(HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

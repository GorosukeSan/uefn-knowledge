# fort_hud_controller.HideElements

> 要約: HUD の要素を全員に隠す（Show / Reset で戻す）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Hides a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
HideElements<public>(HUDElements:[]hud_element_identifier):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `シールドの HUD を HideElements → ResetElementVisibility` → `no error`

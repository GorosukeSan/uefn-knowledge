# fort_playspace.GetHUDController

> 要約: 現在の `fort_playspace` の `fort_hud_controller` を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Playspaces`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Get the `fort_hud_controller` for the current `fort_playspace`.
(Playspace:fort_playspace).GetHUDController<native><public>():fort_hud_controller
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- 拡張関数: `fort_playspace` の値に対して `X.GetHUDController(...)` と呼ぶ

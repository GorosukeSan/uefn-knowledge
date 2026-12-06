# prop_o_matic_manager_device.SetShowPropsRemaining

> 要約: UI に残りのプロップ数を表示するかどうかを切り替える。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Toggle showing the props remaining on the UI.
SetShowPropsRemaining<public>(On:logic):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

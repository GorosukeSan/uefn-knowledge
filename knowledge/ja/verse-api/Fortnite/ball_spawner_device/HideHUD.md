# ball_spawner_device.HideHUD

> 要約: デバイスで設定されている場合、浮遊するHUDアイコンをプレイヤーから隠す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Hides the floating HUD Icons from players, if these have been configured by the device.
HideHUD<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

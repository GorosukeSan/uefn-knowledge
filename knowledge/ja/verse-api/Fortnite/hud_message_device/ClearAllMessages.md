# hud_message_device.ClearAllMessages

> 要約: このHUDメッセージデバイスの対象となるすべてのプレイヤーについて、キューに溜まった*Messages*を消去する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Clears all queued *Messages* from all players that are affected by this HUD Message Device.
ClearAllMessages<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

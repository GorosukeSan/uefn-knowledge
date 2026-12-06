# post_process_device.ResetForAll

> 要約: 開始時の強度に戻し、進行中のブレンドを全プレイヤーに対して終了する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Resets to the starting strength, ending any ongoing blending for all players.
ResetForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

# post_process_device.BlendOutForAll

> 要約: ポストプロセス効果を、全プレイヤーに対して強度0までブレンドアウトし始める。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Starts blending out the post process effect to 0 strength for all players.
BlendOutForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

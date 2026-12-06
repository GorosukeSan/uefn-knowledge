# player_movement_settings_device.Enable

> 要約: デバイスを有効にし、登録済みプレイヤーキャラクターの移動にこのデバイスの設定を反映させる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Enables this device, allowing its properties to affect the registered player characters' movement.
Enable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

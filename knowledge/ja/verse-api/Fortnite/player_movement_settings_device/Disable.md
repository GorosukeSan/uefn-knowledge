# player_movement_settings_device.Disable

> 要約: デバイスを無効にし、登録済みプレイヤーキャラクターへの変更を取り消す。登録プレイヤーのリストは消去されない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disables this device, revoking its change to the registered player characters.
# Disabling this does not clear the list of registered players.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
